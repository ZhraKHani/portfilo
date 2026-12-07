<?php

// ========================================
// 1. Response Headers
// ========================================

header('Content-Type: application/json; charset=UTF-8');
header('Cache-Control: no-store');

// ========================================
// 2. Helpers
// ========================================

function isLocalRequest(): bool
{
    $remote = $_SERVER['REMOTE_ADDR'] ?? '';
    return in_array($remote, ['127.0.0.1', '::1'], true);
}

function sendResponse(bool $success, string $message, int $statusCode = 200, array $extra = []): void
{
    http_response_code($statusCode);

    echo json_encode(array_merge([
        'success' => $success,
        'message' => $message,
    ], $extra), JSON_UNESCAPED_UNICODE);

    exit;
}

function loadConfig(): array
{
    $configFile = __DIR__ . DIRECTORY_SEPARATOR . 'config.php';

    if (!is_file($configFile)) {
        sendResponse(
            false,
            'Server configuration is missing. Create api/config.php from config.example.php.',
            500
        );
    }

    $config = require $configFile;

    if (!is_array($config)) {
        sendResponse(false, 'Invalid server configuration.', 500);
    }

    return $config;
}

// ========================================
// 3. Method check
// ========================================

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    sendResponse(false, 'Method not allowed.', 405);
}

// ========================================
// 4. Read JSON body
// ========================================

$raw = file_get_contents('php://input');
$data = json_decode($raw ?: '', true);

if (!is_array($data)) {
    sendResponse(false, 'Invalid request data.', 400);
}

// ========================================
// 5. Honeypot anti-spam
// ========================================

if (!empty($data['botcheck'])) {
    sendResponse(true, 'Message sent successfully.');
}

// ========================================
// 6. Fields
// ========================================

$name = trim((string) ($data['name'] ?? ''));
$email = trim((string) ($data['email'] ?? ''));
$subject = trim((string) ($data['subject'] ?? ''));
$message = trim((string) ($data['message'] ?? ''));

// ========================================
// 7. Validation
// ========================================

if ($name === '' || $email === '' || $subject === '' || $message === '') {
    sendResponse(false, 'Please fill in all fields.', 422);
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    sendResponse(false, 'Please enter a valid email address.', 422);
}

if (
    mb_strlen($name) > 100 ||
    mb_strlen($subject) > 150 ||
    mb_strlen($message) > 5000 ||
    strlen($email) > 254
) {
    sendResponse(false, 'One or more fields are too long.', 422);
}

// ========================================
// 8. Access key (server-only)
// ========================================

$config = loadConfig();
$accessKey = trim((string) ($config['web3forms_access_key'] ?? ''));
$debugLocal = !empty($config['debug_localhost']);

if (
    $accessKey === '' ||
    $accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY' ||
    $accessKey === 'YOUR_ACCESS_KEY_HERE'
) {
    sendResponse(false, 'Web3Forms access key is not configured on the server.', 500);
}

// ========================================
// 9. Extension checks
// ========================================

if (!extension_loaded('curl')) {
    sendResponse(false, 'PHP cURL extension is not enabled.', 500);
}

if (!extension_loaded('openssl')) {
    sendResponse(false, 'PHP OpenSSL extension is not enabled.', 500);
}

// ========================================
// 10. Web3Forms payload
// ========================================

$payload = [
    'access_key' => $accessKey,
    'name' => $name,
    'email' => $email,
    'subject' => 'Portfolio Contact: ' . $subject,
    'message' => $message,
    'from_name' => $name,
    'replyto' => $email,
];

// ========================================
// 11. Send via cURL
// ========================================

$ch = curl_init('https://api.web3forms.com/submit');

curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => json_encode($payload, JSON_UNESCAPED_UNICODE),
    CURLOPT_HTTPHEADER => [
        'Content-Type: application/json',
        'Accept: application/json',
    ],
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 20,
    CURLOPT_CONNECTTIMEOUT => 10,
]);

$response = curl_exec($ch);
$curlError = curl_error($ch);
$httpCode = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

// ========================================
// 12. Connection errors
// ========================================

if ($response === false || $curlError !== '') {
    error_log('Web3Forms cURL Error: ' . $curlError);

    $extra = [];
    if ($debugLocal && isLocalRequest()) {
        $extra['debug'] = 'cURL error: ' . $curlError;
    }

    sendResponse(
        false,
        'Unable to connect to the email service. Please try again.',
        502,
        $extra
    );
}

// ========================================
// 13. Parse Web3Forms response
// ========================================

$result = json_decode($response, true);

if (
    $httpCode >= 200 &&
    $httpCode < 300 &&
    is_array($result) &&
    !empty($result['success'])
) {
    sendResponse(true, 'Your message has been sent successfully!');
}

// ========================================
// 14. Failed submission
// ========================================

error_log('Web3Forms Error (HTTP ' . $httpCode . '): ' . $response);

$apiMessage = is_array($result)
    ? (string) ($result['message'] ?? 'Unknown Web3Forms error')
    : 'Non-JSON response from Web3Forms';

$publicMessage = 'Message could not be sent. Please try again later.';

// Free-plan server-side block is the common local failure mode.
if (
    $httpCode === 403 ||
    stripos($apiMessage, 'Pro plan is required') !== false ||
    stripos($apiMessage, 'client side') !== false
) {
    $publicMessage =
        'Email provider rejected the server-side request. Web3Forms free plans only accept browser submissions; Pro + IP whitelist is required for PHP.';
}

$extra = [];
if ($debugLocal && isLocalRequest()) {
    $extra['debug'] = 'Web3Forms HTTP ' . $httpCode . ': ' . $apiMessage;
}

sendResponse(false, $publicMessage, 502, $extra);
