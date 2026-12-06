<?php
session_start();
header('Content-Type: text/html; charset=utf-8');

if (!isset($_SESSION['attempts'])) {
    $_SESSION['attempts'] = 1;
} else {
    $_SESSION['attempts']++;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = isset($_POST['userName']) ? trim($_POST['userName']) : '';
    $phone = isset($_POST['userPhone']) ? trim($_POST['userPhone']) : '';

    $errors = [];

    if (mb_strlen($name, 'UTF-8') < 6) {
        $errors[] = 'Поле «Ваше имя» должно содержать не менее 6 символов (сейчас: ' . mb_strlen($name, 'UTF-8') . ').';
    }

    if (mb_strlen($phone, 'UTF-8') < 6) {
        $errors[] = 'Поле «Номер телефона / сообщение» должно содержать не менее 6 символов (сейчас: ' . mb_strlen($phone, 'UTF-8') . ').';
    }

    if (!empty($errors)) {
        http_response_code(400);
        echo '<div>';
        echo '<strong>Ошибка валидации на сервере:</strong><br>';
        foreach ($errors as $error) {
            echo '• ' . htmlspecialchars($error, ENT_QUOTES, 'UTF-8') . '<br>';
        }
        echo '<small>Попытка отправки №' . $_SESSION['attempts'] . '</small>';
        echo '</div>';
        exit;
    }

    $combinedData = 'Имя клиента: ' . htmlspecialchars($name, ENT_QUOTES, 'UTF-8')
        . ' | Контактные данные: ' . htmlspecialchars($phone, ENT_QUOTES, 'UTF-8');

    echo '<div>';
    echo '<strong>Данные успешно получены и обработаны сервером!</strong><br>';
    echo '<span>Объединенная строка: <em>' . $combinedData . '</em></span><br>';
    echo '<small>Всего попыток отправки за сессию: ' . $_SESSION['attempts'] . '</small>';
    echo '</div>';
} else {
    echo 'Скрипт ожидает POST-запрос от формы.';
}
