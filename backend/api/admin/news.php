<?php

declare(strict_types=1);
require_once dirname(__DIR__, 2) . '/config.php';
require_once __DIR__ . '/session.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

borealis_admin_start_session();
if (!borealis_admin_is_authenticated()) {
    borealis_admin_respond([
        'ok' => false,
        'error' => 'Not authenticated'
    ], 401);
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'GET') {
    try {
        $pdo = mivlgu_pdo();

        if (isset($_GET['id'])) {
            $id = filter_var($_GET['id'], FILTER_VALIDATE_INT);
            if ($id === false || $id <= 0) {
                borealis_admin_respond([
                    'ok' => false,
                    'error' => 'Incorrect id'
                ], 422);
            }

            $stmt = $pdo->prepare(
                'SELECT id, title, published_at, image, short_text, full_text
                 FROM news
                 WHERE id = :id'
            );

            $stmt->execute([':id' => $id]);
            $news = $stmt->fetch(PDO::FETCH_ASSOC);
            if ($news === false) {
                borealis_admin_respond([
                    'ok' => false,
                    'error' => 'News not found'
                ], 404);
            }

            borealis_admin_respond([
                'ok' => true,
                'news' => $news
            ]);
        }

        $stmt = $pdo->query(
            'SELECT id, title, published_at, image, short_text, full_text
             FROM news
             ORDER BY published_at DESC, id DESC'
        );

        $news = $stmt->fetchAll(PDO::FETCH_ASSOC);
        borealis_admin_respond([
            'ok' => true,
            'news' => $news
        ]);
    } catch (Throwable $e) {
        error_log('Admin news API error: ' . $e->getMessage());
        borealis_admin_respond([
            'ok' => false,
            'error' => 'Internal server error'
        ], 500);
    }
}

if ($method !== 'POST') {
    header('Allow: GET, POST');

    borealis_admin_respond([
        'ok' => false,
        'error' => 'Method not supported'
    ], 405);
}

if (!borealis_admin_check_csrf()) {
    borealis_admin_respond([
        'ok' => false,
        'error' => 'Invalid CSRF token'
    ], 403);
}

$action = $_POST['action'] ?? '';

try {
    $pdo = mivlgu_pdo();

    if ($action === 'delete') {
        $id = filter_var($_POST['id'] ?? '', FILTER_VALIDATE_INT);

        if ($id === false || $id <= 0) {
            borealis_admin_respond([
                'ok' => false,
                'error' => 'Incorrect id'
            ], 422);
        }

        $stmt = $pdo->prepare('DELETE FROM news WHERE id = :id');
        $stmt->execute([':id' => $id]);
        if ($stmt->rowCount() === 0) {
            borealis_admin_respond([
                'ok' => false,
                'error' => 'News not found'
            ], 404);
        }

        borealis_admin_respond([
            'ok' => true,
            'message' => 'News deleted'
        ]);
    }

    if ($action === 'create' || $action === 'update') {
        $id = null;
        $currentImage = null;

        if ($action === 'update') {
            $id = filter_var($_POST['id'] ?? '', FILTER_VALIDATE_INT);

            if ($id === false || $id <= 0) {
                borealis_admin_respond([
                    'ok' => false,
                    'error' => 'Incorrect id'
                ], 422);
            }

            $stmt = $pdo->prepare(
                'SELECT id, image FROM news WHERE id = :id'
            );
            $stmt->execute([':id' => $id]);
            $currentNews = $stmt->fetch(PDO::FETCH_ASSOC);
            if ($currentNews === false) {
                borealis_admin_respond([
                    'ok' => false,
                    'error' => 'News not found'
                ], 404);
            }

            $currentImage = $currentNews['image'];
        }

        $title = trim($_POST['title'] ?? '');
        $publishedAt = trim($_POST['published_at'] ?? '');
        $shortText = trim($_POST['short_text'] ?? '');
        $fullText = trim($_POST['full_text'] ?? '');

        if ($title === ''
            || $publishedAt === ''
            || $shortText === ''
            || $fullText === '') {
            throw new InvalidArgumentException(
                'All news fields are required'
            );
        }

        $publishedAt = str_replace('T', ' ', $publishedAt);
        if (strlen($publishedAt) === 16) {
            $publishedAt .= ':00';
        }

        $date = DateTime::createFromFormat('!Y-m-d H:i:s', $publishedAt);
        $dateErrors = DateTime::getLastErrors();

        if ($date === false
            || ($dateErrors !== false
                && ($dateErrors['warning_count'] > 0
                    || $dateErrors['error_count'] > 0
                )
            )
            || $date->format('Y-m-d H:i:s') !== $publishedAt
) {
            throw new InvalidArgumentException(
                'Incorrect publication date'
            );
        }

        $image = '';
        if (isset($_FILES['image_file'])
            && $_FILES['image_file']['error'] !== UPLOAD_ERR_NO_FILE) {

            $file = $_FILES['image_file'];
            if ($file['error'] !== UPLOAD_ERR_OK) {
                throw new InvalidArgumentException(
                    'Image upload failed'
                );
            }

            if ($file['size'] > 5 * 1024 * 1024) {
                throw new InvalidArgumentException(
                    'Image must not exceed 5 MB'
                );
            }

            $finfo = new finfo(FILEINFO_MIME_TYPE);
            $mime = $finfo->file($file['tmp_name']);

            $allowedTypes = [
                'image/jpeg' => 'jpg',
                'image/png' => 'png',
                'image/webp' => 'webp',
                'image/gif' => 'gif'
            ];

            if (!isset($allowedTypes[$mime])) {
                throw new InvalidArgumentException(
                    'Unsupported image format'
                );
            }

            $uploadDirectory = '/var/www/frontend/public/img/news';
            if (!is_dir($uploadDirectory)) {
                if (!mkdir($uploadDirectory, 0775, true)) {
                    throw new RuntimeException(
                        'Cannot create image directory'
                    );
                }
            }

            if (!is_writable($uploadDirectory)) {
                throw new RuntimeException(
                    'Image directory is not writable'
                );
            }

            $fileName = bin2hex(random_bytes(16))
                . '.'
                . $allowedTypes[$mime];

            $destination = $uploadDirectory . '/' . $fileName;

            if (!move_uploaded_file($file['tmp_name'], $destination)) {
                throw new RuntimeException(
                    'Cannot save uploaded image'
                );
            }

            $image = '/img/news/' . $fileName;
        }
        else {
            $imagePath = trim($_POST['image_path'] ?? '');

            if ($imagePath === '' && $action === 'update') {
                $image = $currentImage;
            }
            elseif ($imagePath !== '') {
                if (!str_starts_with($imagePath, '/') || str_contains($imagePath, '..')) {
                    throw new InvalidArgumentException(
                        'Incorrect image path'
                    );
                }

                $publicDirectory = realpath('/var/www/frontend/public');
                $imageFile = realpath('/var/www/frontend/public' . $imagePath);

                if (
                    $publicDirectory === false
                    || $imageFile === false
                    || !is_file($imageFile)
                    || !str_starts_with(
                        $imageFile,
                        $publicDirectory . DIRECTORY_SEPARATOR
                    )
                ) {
                    throw new InvalidArgumentException(
                        'Image file not found'
                    );
                }

                $image = $imagePath;
            }
            else {
                throw new InvalidArgumentException(
                    'Image is required'
                );
            }
        }

        if ($action === 'create') {
            $stmt = $pdo->prepare(
                'INSERT INTO news
                    (title, published_at, image, short_text, full_text)
                 VALUES
                    (:title, :published_at, :image, :short_text, :full_text)'
            );

            $stmt->execute([
                ':title' => $title,
                ':published_at' => $publishedAt,
                ':image' => $image,
                ':short_text' => $shortText,
                ':full_text' => $fullText
            ]);

            borealis_admin_respond([
                'ok' => true,
                'message' => 'News created',
                'id' => (int) $pdo->lastInsertId()
            ]);
        }

        if ($action === 'update') {
            $stmt = $pdo->prepare(
                'UPDATE news
                 SET
                    title = :title,
                    published_at = :published_at,
                    image = :image,
                    short_text = :short_text,
                    full_text = :full_text
                 WHERE id = :id'
            );

            $stmt->execute([
                ':title' => $title,
                ':published_at' => $publishedAt,
                ':image' => $image,
                ':short_text' => $shortText,
                ':full_text' => $fullText,
                ':id' => $id
            ]);

            borealis_admin_respond([
                'ok' => true,
                'message' => 'News updated',
                'id' => $id
            ]);
        }
    }

    borealis_admin_respond([
        'ok' => false,
        'error' => 'Unknown action'
    ], 400);

} catch (InvalidArgumentException $e) {
    borealis_admin_respond([
        'ok' => false,
        'error' => $e->getMessage()
    ], 422);

} catch (Throwable $e) {
    error_log('Admin news API error: ' . $e->getMessage());
    borealis_admin_respond([
        'ok' => false,
        'error' => 'Internal server error'
    ], 500);
}
