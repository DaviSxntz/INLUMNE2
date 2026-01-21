<?php
header('Content-Type: application/json; charset=utf-8');

// -------- CONFIG DB (XAMPP padrão) --------
$db_host = 'localhost';
$db_user = 'root';
$db_pass = '';
$db_name = 'inlumne_site';

// -------- Helpers --------
function respond($ok, $message, $extra = []) {
  http_response_code($ok ? 200 : 400);
  echo json_encode(array_merge([
    'ok' => $ok,
    'message' => $message
  ], $extra), JSON_UNESCAPED_UNICODE);
  exit;
}

// Aceita apenas POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  respond(false, 'Método inválido. Use POST.');
}

// -------- Lê dados do POST --------
// Se você enviar via fetch(FormData), vem em $_POST normalmente.
$nome     = trim($_POST['nome'] ?? '');
$email    = trim($_POST['email'] ?? '');
$telefone = trim($_POST['telefone'] ?? '');
$empresa  = trim($_POST['empresa'] ?? '');
$mensagem = trim($_POST['mensagem'] ?? '');

// Validações mínimas
if ($nome === '' || $email === '') {
  respond(false, 'Preencha nome e e-mail.');
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
  respond(false, 'E-mail inválido.');
}

// Metadados opcionais
$ip = $_SERVER['REMOTE_ADDR'] ?? null;
$ua = $_SERVER['HTTP_USER_AGENT'] ?? null;

// -------- Conecta --------
$mysqli = new mysqli($db_host, $db_user, $db_pass, $db_name);
if ($mysqli->connect_error) {
  respond(false, 'Erro ao conectar no banco.', ['error' => $mysqli->connect_error]);
}
$mysqli->set_charset('utf8mb4');

// -------- Insere --------
$sql = "INSERT INTO leads (nome, email, telefone, empresa, mensagem, ip, user_agent)
        VALUES (?, ?, ?, ?, ?, ?, ?)";

$stmt = $mysqli->prepare($sql);
if (!$stmt) {
  respond(false, 'Erro ao preparar query.', ['error' => $mysqli->error]);
}

$stmt->bind_param(
  "sssssss",
  $nome,
  $email,
  $telefone,
  $empresa,
  $mensagem,
  $ip,
  $ua
);

if (!$stmt->execute()) {
  respond(false, 'Erro ao salvar lead.', ['error' => $stmt->error]);
}

$stmt->close();
$mysqli->close();

respond(true, 'Lead salvo com sucesso!');
?>