<?php
// Contact form handler for /contact/ (served at /contact/send.php by scripts/assemble.sh).
// Sends the message to the site inbox with PHP mail() on Hostinger: no third-party service, nothing stored.
// Spam guards: hidden honeypot field, minimum fill time, per-visitor rate limit, length limits, header-injection checks.
// Answers JSON to the page's script, or redirects back to /contact/ when the browser posted without JavaScript.

const TO = 'hello@foreverstacks.com';
const FROM = 'no-reply@foreverstacks.com';   // must be an address on the site's own domain for Hostinger to send it
const TOPICS = ['Correction', 'Farm report', 'Price question', 'Feature idea', 'Privacy request', 'Business', 'Other'];
const MAX_PER_HOUR = 5;

$wantsJson = stripos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false;

function done($ok, $msg, $code = 200) {
  global $wantsJson;
  if ($wantsJson) {
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode(['ok' => $ok, 'message' => $msg]);
  } else {
    $back = parse_url($_SERVER['HTTP_REFERER'] ?? '', PHP_URL_PATH) ?: '';
    if (!preg_match('#^/contact/([a-z-]+/)?$#', $back)) $back = '/contact/';
    header('Location: ' . $back . '?' . ($ok ? 'sent=1' : 'error=1') . '#write', true, 303);
  }
  exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { header('Location: /contact/', true, 302); exit; }

$field = function ($k, $max) { return trim(mb_substr((string)($_POST[$k] ?? ''), 0, $max)); };
$topic   = $field('topic', 40);
$name    = $field('name', 80);
$email   = $field('email', 160);
$message = $field('message', 5000);
$trap    = $field('website', 200);
$started = (int)($_POST['t'] ?? 0);

// Bots fill every field and submit at once: pretend it worked so they learn nothing.
if ($trap !== '' || ($started > 0 && (time() * 1000 - $started) < 3000)) done(true, 'Thanks! Your message is on its way.');

if (!in_array($topic, TOPICS, true)) $topic = 'Other';
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || preg_match('/[\r\n]/', $email)) done(false, 'Please enter a valid email address so we can reply.', 422);
if (mb_strlen($message) < 10) done(false, 'Please write a little more so we can help.', 422);
$name = preg_replace('/[\r\n<>"]+/', ' ', $name);

// Rate limit: a few messages an hour from one visitor (hashed IP in the server's temp folder, cleared after an hour).
$ip = $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? '';
$ip = trim(explode(',', $ip)[0]);
$file = sys_get_temp_dir() . '/fs-contact-' . hash('sha256', 'fs-contact|' . $ip);
$hits = array_filter(@json_decode(@file_get_contents($file), true) ?: [], function ($t) { return $t > time() - 3600; });
if (count($hits) >= MAX_PER_HOUR) done(false, 'You have sent several messages in the last hour. Please try again later.', 429);
$hits[] = time();
@file_put_contents($file, json_encode(array_values($hits)), LOCK_EX);

$subject = 'Forever Stacks contact: ' . $topic . ($name !== '' ? ' from ' . $name : '');
$body = "Topic: $topic\nName: " . ($name !== '' ? $name : '(not given)') . "\nEmail: $email\nPage: " . (parse_url($_SERVER['HTTP_REFERER'] ?? '', PHP_URL_PATH) ?: '/contact/') . "\nSent: " . gmdate('Y-m-d H:i') . " UTC\n\n" . $message . "\n";
$headers = [
  'From: Forever Stacks <' . FROM . '>',
  'Reply-To: ' . ($name !== '' ? '"' . $name . '" ' : '') . '<' . $email . '>',
  'Content-Type: text/plain; charset=UTF-8',
  'X-Mailer: ForeverStacks-Contact',
];
$sent = @mail(TO, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, implode("\r\n", $headers), '-f' . FROM);

if (!$sent) done(false, 'Sorry, your message could not be sent right now. Please email us at ' . TO . '.', 500);
done(true, 'Thanks! Your message is on its way. We aim to reply within a few days.');
