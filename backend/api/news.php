<?php
declare(strict_types=1);

require_once dirname(__DIR__) . '/config.php';

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

function respond(array $payload, int $code = 200): void
{
    http_response_code($code);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    exit;
}

try {
    $pdo = mivlgu_pdo();
    $method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

    if ($method !== 'GET') {
        respond([
            'ok' => false,
            'error' => "Method not supported"
        ], 405);
    }

    $sql = '
        SELECT
            id,
            title,
            published_at AS date,
            image,
            short_text AS shortText,
            full_text AS fullText
        FROM news
    ';

    if (isset($_GET['id'])) {
        $id = filter_var($_GET['id'], FILTER_VALIDATE_INT);

        if ($id === false || $id <= 0) {
            respond([
                'ok' => false,
                'error' => 'Incorrect id'
            ], 422);
        }

        $stmt = $pdo -> prepare($sql . ' WHERE id = :id');
        $stmt -> execute([':id' => $id]);

        $news = $stmt -> fetch(PDO::FETCH_ASSOC);
        if ($news === false) {
            respond([
                'ok' => false,
                'error' => 'News not found'
            ], 404);
        }

        respond([
            'ok' => true,
            'news' => $news
        ]);
    }

    if (isset($_GET['limit'])) {
        $limit = filter_var($_GET['limit'], FILTER_VALIDATE_INT);

        if ($limit === false || $limit < 1 || $limit > 4) {
            respond([
                'ok' => false,
                'error' => 'Incorrect number of news'
            ], 422);
        }

        $stmt = $pdo -> prepare($sql . ' ORDER BY published_at DESC, id DESC LIMIT :limit');
        $stmt -> bindValue(':limit', $limit, PDO::PARAM_INT);
        $stmt -> execute();

        $news = $stmt -> fetchAll(PDO::FETCH_ASSOC);

        respond([
            'ok' => true,
            'news' => $news
        ]);
    }

    $page = filter_var($_GET['page'] ?? '1', FILTER_VALIDATE_INT);
    if ($page === false || $page < 1) {
        respond([
            'ok' => false,
            'error' => 'Incorrect page number'
        ], 422);
    }

    $perPage = 4;

    $totalItems = (int)$pdo -> query('SELECT COUNT(*) FROM news') -> fetchColumn();
    $totalPages = (int)ceil($totalItems / $perPage);
    if ($totalItems > 0 && $page > $totalPages) {
        respond([
            'ok' => false,
            'error' => 'Page not found'
        ], 404);
    }

    $offset = ($page - 1) * $perPage;

    $stmt = $pdo->prepare($sql . ' ORDER BY published_at DESC, id DESC LIMIT :limit OFFSET :offset');
    $stmt -> bindValue(':limit', $perPage, PDO::PARAM_INT);
    $stmt -> bindValue(':offset', $offset, PDO::PARAM_INT);
    $stmt -> execute();

    $news = $stmt -> fetchAll(PDO::FETCH_ASSOC);

    respond([
        'ok' => true,
        'news' => $news,
        'pagination' => [
            'page' => $page,
            'perPage' => $perPage,
            'totalItems' => $totalItems,
            'totalPages' => $totalPages
        ]
    ]);
} catch (Throwable $e) {
    respond([
        'ok' => false,
        'error' => $e -> getMessage()
    ], 500);
}

    