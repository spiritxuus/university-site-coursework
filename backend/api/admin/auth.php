<?php

declare(strict_types=1);
require_once __DIR__ . '/session.php';
header('Content-Type: application/json; charset=utf-8');
borealis_admin_start_session();
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($method === 'GET') {
    borealis_admin_respond([
        'ok' => true,
        'authenticated' => borealis_admin_is_authenticated(),
        'username' => $_SESSION['admin_user'] ?? null,
        'csrfToken' => borealis_admin_get_csrf_token()
    ]);
}

if ($method === 'POST') {
    if (!borealis_admin_check_csrf()) {
        borealis_admin_respond([
            'ok' => false,
            'error' => 'Invalid CSRF token'
        ], 403);
    }

    $data = json_decode(file_get_contents('php://input'), true);
    if (!is_array($data)) {
        borealis_admin_respond([
            'ok' => false,
            'error' => 'Invalid request data'
        ], 400);
    }

    $action = $data['action'] ?? '';

    if ($action === 'login') {
        $authFile = dirname(__DIR__, 2) . '/data/admin-auth.json';
        if (!is_file($authFile)) {
            borealis_admin_respond([
                'ok' => false,
                'error' => 'Administrator account is not configured'
            ], 503);
        }

        $auth = json_decode(file_get_contents($authFile), true);

        if (!is_array($auth) || !isset($auth['user'], $auth['password_hash'])) {
            borealis_admin_respond([
                'ok' => false,
                'error' => 'Invalid administrator configuration'
            ], 500);
        }

        $username = $data['username'] ?? '';
        $password = $data['password'] ?? '';

        if (!is_string($username)
            || !is_string($password)
            || !hash_equals($auth['user'], $username)
            || !password_verify($password, $auth['password_hash'])) {
            borealis_admin_respond([
                'ok' => false,
                'error' => 'Incorrect login or password'
            ], 401);
        }

        session_regenerate_id(true);
        $_SESSION['admin_user'] = $auth['user'];
        $_SESSION['admin_csrf'] = bin2hex(random_bytes(32));

        borealis_admin_respond([
            'ok' => true,
            'authenticated' => true,
            'username' => $_SESSION['admin_user'],
            'csrfToken' => $_SESSION['admin_csrf']
        ]);
    }

    if ($action === 'logout') {
        if (!borealis_admin_is_authenticated()) {
            borealis_admin_respond([
                'ok' => false,
                'error' => 'Not authenticated'
            ], 401);
        }

        unset($_SESSION['admin_user']);
        session_regenerate_id(true);
        $_SESSION['admin_csrf'] = bin2hex(random_bytes(32));
        borealis_admin_respond([
            'ok' => true,
            'authenticated' => false,
            'username' => null,
            'csrfToken' => $_SESSION['admin_csrf']
        ]);
    }

    borealis_admin_respond([
        'ok' => false,
        'error' => 'Unknown action'
    ], 400);
}


header('Allow: GET, POST');
borealis_admin_respond([
    'ok' => false,
    'error' => 'Method not supported'
], 405);