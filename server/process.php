<?php
header('Content-Type: text/html; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = isset($_POST['userName']) ? trim($_POST['userName']) : '';
    $phone = isset($_POST['userPhone']) ? trim($_POST['userPhone']) : '';

    $combinedData = 'Имя клиента: ' . htmlspecialchars($name, ENT_QUOTES, 'UTF-8')
        . ' | Контактные данные: ' . htmlspecialchars($phone, ENT_QUOTES, 'UTF-8');

    echo '<div>';
    echo '<strong>Данные успешно получены сервером!</strong><br>';
    echo '<span>Объединенная строка: <em>' . $combinedData . '</em></span>';
    echo '</div>';
} else {
    echo 'Скрипт ожидает POST-запрос от формы.';
}
