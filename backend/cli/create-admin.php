<?php

//docker compose exec web php /var/www/html/cli/create-admin.php
declare(strict_types=1);

if (PHP_SAPI !== 'cli') {
    http_response_code(404);
    exit('Access denied');
}

function read_hidden_password(string $prompt): string
{
    fwrite(STDOUT, $prompt);

    if (PHP_OS_FAMILY !== "Windows") {
        system('stty -echo');
    }

    $value = trim((string) fgets(STDIN));

    if (PHP_OS_FAMILY !== "Windows") {
        system('stty echo');
        fwrite(STDOUT, PHP_EOL);
    }

    return $value;
}

$authFile = __DIR__ . '/../data/admin-auth.json';
if (file_exists($authFile)) {
    exit("Учётная запись администратора уже существует.\n");
}

fwrite(STDOUT, "Введите логин: ");
$username = trim((string) fgets(fopen('php://stdin', 'r')));
if ($username === '') {
    exit("Логин не должен быть пустым.\n");
}

$password = read_hidden_password("Введите пароль: ");
if ($password === '') {
    exit("Пароль не должен быть пустым.\n");
}

$passwordConfirmation = read_hidden_password("Повторите пароль: ");
if ($password !== $passwordConfirmation) {
    exit("Пароли не совпадают.\n");
}

$data = [
    'user' => $username,
    'password_hash' => password_hash($password, PASSWORD_DEFAULT)
];
$json = json_encode($data,JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);

if ($json === false) {
    exit("Не удалось сформировать файл учётных данных.\n");
}

if (file_put_contents($authFile, $json, LOCK_EX) === false) {
    exit("Не удалось сохранить учётные данные.\n");
}

chmod($authFile, 0600);
echo "Учётная запись администратора успешно создана.\n";