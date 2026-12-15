<?php

declare(strict_types=1);

function borealis_admin_start_session(): void
{
    if (session_status() === PHP_SESSION_ACTIVE) {
        return;
    }

    session_name('borealis_admin');
    ini_set('session.use_strict_mode', '1');
    ini_set('session.use_only_cookies', '1');

    $secure = isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';

    session_set_cookie_params([
        'lifetime' => 0,
        'path' => '/',
        'secure' => $secure,
        'httponly' => true,
        'samesite' => 'Lax'
    ]);

    session_start();
}

function borealis_admin_respond(array $payload, int $code = 200): void
{
    http_response_code($code);

    echo json_encode(
        $payload,
        JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT
    );

    exit;
}

function borealis_admin_is_authenticated(): bool
{
    return isset($_SESSION['admin_user'])
        && is_string($_SESSION['admin_user'])
        && $_SESSION['admin_user'] !== '';
}

function borealis_admin_get_csrf_token(): string
{
    if (
        !isset($_SESSION['admin_csrf'])
        || !is_string($_SESSION['admin_csrf'])
    ) {
        $_SESSION['admin_csrf'] = bin2hex(random_bytes(32));
    }

    return $_SESSION['admin_csrf'];
}


function borealis_admin_check_csrf(): bool
{
    $sessionToken = $_SESSION['admin_csrf'] ?? '';
    $requestToken = $_SERVER['HTTP_X_CSRF_TOKEN'] ?? '';

    return is_string($sessionToken)
        && is_string($requestToken)
        && $sessionToken !== ''
        && hash_equals($sessionToken, $requestToken);
}