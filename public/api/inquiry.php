<?php
/**
 * Optional Hostinger PHP Relay for SNA Square Learning & Development
 *
 * Upload dist/ contents to Hostinger public_html/ (this file becomes public_html/api/inquiry.php).
 * Paste your Google Apps Script Web App URL below and set INQUIRY_ENDPOINT_URL = '/api/inquiry.php'
 * in src/data/siteData.js so webhook URLs and tokens stay private on Hostinger.
 */

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

$GOOGLE_APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxHYsqDv5Sn_zuTAe8iEeptVcHGOSTOMPeqM5_k6XSR4Nlp5gpnJpHt7BfohfANLNrU/exec';

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid JSON payload']);
    exit;
}

// Basic server-side validation
$name = trim((string)($data['name'] ?? ''));
$email = trim((string)($data['email'] ?? ''));
$phone = preg_replace('/\D+/', '', (string)($data['phone'] ?? ''));

if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($phone) < 10) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Valid name, email, and 10-digit phone are required.']);
    exit;
}

if (strpos($GOOGLE_APPS_SCRIPT_URL, 'http') !== 0) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Webhook URL is not configured on server.']);
    exit;
}

$ch = curl_init($GOOGLE_APPS_SCRIPT_URL);
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_FOLLOWLOCATION => true,
    CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
    CURLOPT_POSTFIELDS => json_encode($data),
    CURLOPT_TIMEOUT => 12,
]);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$curlError = curl_error($ch);
curl_close($ch);

if ($curlError || $httpCode >= 400) {
    http_response_code(502);
    echo json_encode(['ok' => false, 'error' => 'Failed to forward inquiry.']);
    exit;
}

echo json_encode(['ok' => true]);
