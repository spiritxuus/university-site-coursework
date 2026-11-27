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

    $idRaw = $_GET['id'] ?? null;

    if ($idRaw === null) {
        $sql .= ' ORDER BY id DESC';
        $news = $pdo->query($sql)->fetchAll(PDO::FETCH_ASSOC);
    } else {
        if (
            !is_string($idRaw) ||
            !ctype_digit($idRaw) ||
            (int) $idRaw <= 0
        ) {
            respond([
                'ok' => false,
                'error' => 'Incorrect id'
            ], 422);
        }

        $stmt = $pdo->prepare($sql . ' WHERE id = :id');
        $stmt->execute([
                ':id' => (int) $idRaw
            ]);

        $news = $stmt->fetch(PDO::FETCH_ASSOC);
        if ($news === false) {
                respond([
                    'ok' => false,
                    'error' => 'News not found'
                ], 404);
        } 
    }

    respond([
        'ok' => true,
        'news' => $news
    ]);
    
} catch (Throwable $e) {
    respond([
        'ok' => false,
        'error' => $e->getMessage()
    ], 500);
}

    