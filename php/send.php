<?php
/**
 * =========================================================================
 * SEND.PHP
 * Обработчик формы заказа.
 *
 * Текущая версия — заготовка (template). Она:
 *   1. Принимает и валидирует данные из формы (телефон, назва товару).
 *   2. Формирует единое сообщение о заказе.
 *   3. Подготовлена для отправки этого сообщения в Telegram через Bot API
 *      сразу на НЕСКОЛЬКО chat_id (например: менеджер, склад, архив).
 *
 * Чтобы подключить реальную отправку в Telegram, позже нужно будет:
 *   - вписать свой $TELEGRAM_BOT_TOKEN;
 *   - вписать реальные chat_id в массив $TELEGRAM_CHAT_IDS;
 *   - раскомментировать блок отправки внизу файла.
 * =========================================================================
 */

declare(strict_types=1);

// Разрешаем запросы только методом POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit('Метод не дозволено');
}

// -------------------------------------------------------------------------
// НАСТРОЙКИ TELEGRAM
// -------------------------------------------------------------------------

// Telegram Bot Token — токен, который выдаёт @BotFather
$TELEGRAM_BOT_TOKEN = 'ВАШ_ТОКЕН_БОТА';

// Список chat_id, куда должно приходить уведомление о заказе.
// Можно указать один chat_id или несколько — сообщение уйдёт всем по очереди.
$TELEGRAM_CHAT_IDS = [
    // 'Chat ID №1' => '000000001',
    // 'Chat ID №2' => '000000002',
    // 'Chat ID №3' => '000000003',
];

// -------------------------------------------------------------------------
// ПРИЁМ И ВАЛИДАЦИЯ ДАННЫХ ФОРМЫ
// -------------------------------------------------------------------------

$phone   = trim($_POST['phone'] ?? '');
$product = trim($_POST['product'] ?? 'Товар не вказано');

$errors = [];

// Простая проверка телефона: цифры, пробелы, +, скобки, дефис, длина 10-17 символов
if ($phone === '' || !preg_match('/^\+?[0-9\s\(\)\-]{10,17}$/', $phone)) {
    $errors[] = 'Невірний формат телефону';
}

if (!empty($errors)) {
    http_response_code(422);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['success' => false, 'errors' => $errors], JSON_UNESCAPED_UNICODE);
    exit;
}

// -------------------------------------------------------------------------
// ФОРМИРОВАНИЕ ТЕКСТА УВЕДОМЛЕНИЯ
// -------------------------------------------------------------------------

$message = sprintf(
    "🛒 Нове замовлення\n\nТовар: %s\nТелефон: %s\nДата: %s",
    $product,
    $phone,
    date('d.m.Y H:i')
);

// -------------------------------------------------------------------------
// ОТПРАВКА В TELEGRAM (пока закомментировано — включить после настройки токена)
// -------------------------------------------------------------------------

/*
function sendToTelegram(string $token, string $chatId, string $text): bool
{
    $url = "https://api.telegram.org/bot{$token}/sendMessage";

    $payload = [
        'chat_id' => $chatId,
        'text'    => $text,
    ];

    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query($payload));
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_TIMEOUT, 10);

    $response = curl_exec($ch);
    $success  = curl_errno($ch) === 0;
    curl_close($ch);

    return $success && $response !== false;
}

foreach ($TELEGRAM_CHAT_IDS as $label => $chatId) {
    sendToTelegram($TELEGRAM_BOT_TOKEN, $chatId, $message);
}
*/

// -------------------------------------------------------------------------
// ОТВЕТ КЛИЕНТУ
// -------------------------------------------------------------------------

header('Content-Type: application/json; charset=utf-8');
echo json_encode(['success' => true, 'message' => 'Замовлення прийнято'], JSON_UNESCAPED_UNICODE);
