<?php
/**
 * Recibe el formulario de contacto (JSON por POST) y lo envía por email.
 *
 * - Si existe `config-correo.php` con datos SMTP, envía por SMTP autenticado (PHPMailer). RECOMENDADO.
 * - Si no existe, usa la función mail() de PHP, que en muchos hosting compartidos no llega o va a spam.
 *
 * Copia `config-correo.ejemplo.php` como `config-correo.php` EN EL SERVIDOR y rellénalo.
 * `config-correo.php` lleva la contraseña: NO lo subas a GitHub (ya está en .gitignore).
 */
declare(strict_types=1);

use PHPMailer\PHPMailer\Exception as MailException;
use PHPMailer\PHPMailer\PHPMailer;

const ESPERA_SEGUNDOS = 30; // mínimo entre mensajes de una misma IP

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

$config = [
    'smtp_host'      => '',
    'smtp_puerto'    => 587,
    'smtp_seguridad' => 'tls', // 'tls' (puerto 587), 'ssl' (puerto 465) o 'none'
    'smtp_usuario'   => '',
    'smtp_clave'     => '',
    'remitente'      => '',
    'destino'        => 'jsersan@gmail.com',
    'depurar'        => false,
];
$ficheroConfig = __DIR__ . '/config-correo.php';
if (is_file($ficheroConfig)) {
    $extra = include $ficheroConfig;
    if (is_array($extra)) {
        $config = array_merge($config, $extra);
    }
}

function responder($codigo, $cuerpo)
{
    http_response_code($codigo);
    echo json_encode($cuerpo, JSON_UNESCAPED_UNICODE);
    exit;
}

/** Quita saltos de línea (evita inyección de cabeceras) y recorta. */
function linea($texto, $max)
{
    $t = trim(preg_replace('/\s*[\r\n]+\s*/', ' ', (string) $texto));
    return function_exists('mb_substr') ? mb_substr($t, 0, $max) : substr($t, 0, $max);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    responder(405, ['ok' => false, 'error' => 'metodo']);
}

$datos = json_decode((string) file_get_contents('php://input'), true);
if (!is_array($datos)) {
    responder(400, ['ok' => false, 'error' => 'formato']);
}

// Señuelo anti-spam: un bot lo rellena; fingimos éxito sin enviar nada.
if (!empty($datos['web'])) {
    responder(200, ['ok' => true]);
}

$nombre  = linea($datos['nombre'] ?? '', 100);
$email   = linea($datos['email'] ?? '', 200);
$tipo    = linea($datos['tipo'] ?? '', 60);
$mensaje = trim((string) ($datos['mensaje'] ?? ''));
$mensaje = function_exists('mb_substr') ? mb_substr($mensaje, 0, 2000) : substr($mensaje, 0, 2000);

if ($nombre === '' || strlen($mensaje) < 10 || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    responder(422, ['ok' => false, 'error' => 'datos']);
}

// Límite sencillo por IP (fichero temporal).
$ip = $_SERVER['REMOTE_ADDR'] ?? 'desconocida';
$marca = sys_get_temp_dir() . '/contacto_' . md5($ip);
if (is_file($marca) && (time() - (int) filemtime($marca)) < ESPERA_SEGUNDOS) {
    responder(429, ['ok' => false, 'error' => 'espera']);
}

$dominio = preg_replace('/^www\./', '', (string) ($_SERVER['SERVER_NAME'] ?? 'localhost'));
$asunto  = 'Contacto web: ' . ($tipo !== '' ? $tipo : 'mensaje');
$cuerpo  = "Nombre: $nombre\nEmail: $email\nAsunto: $tipo\n\n$mensaje\n";

$ok = false;
$detalle = '';

if ($config['smtp_host'] !== '') {
    // ---- SMTP autenticado (recomendado) ----
    require __DIR__ . '/phpmailer/Exception.php';
    require __DIR__ . '/phpmailer/PHPMailer.php';
    require __DIR__ . '/phpmailer/SMTP.php';

    try {
        $mail = new PHPMailer(true);
        $mail->CharSet = 'UTF-8';
        $mail->isSMTP();
        $mail->Host = $config['smtp_host'];
        $mail->Port = (int) $config['smtp_puerto'];
        $mail->Timeout = 15;
        $mail->SMTPAuth = $config['smtp_usuario'] !== '';
        $mail->Username = $config['smtp_usuario'];
        $mail->Password = $config['smtp_clave'];
        if ($config['smtp_seguridad'] === 'ssl') {
            $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
        } elseif ($config['smtp_seguridad'] === 'tls') {
            $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        } else {
            $mail->SMTPSecure = '';
            $mail->SMTPAutoTLS = false;
        }

        // El remitente debe ser la cuenta autenticada (o una dirección de tu dominio).
        $remitente = $config['remitente'] !== '' ? $config['remitente'] : $config['smtp_usuario'];
        $mail->setFrom($remitente, 'Portfolio de figuras');
        $mail->addAddress($config['destino']);
        $mail->addReplyTo($email, $nombre); // al pulsar "Responder" contestas al visitante
        $mail->isHTML(false);
        $mail->Subject = $asunto;
        $mail->Body = $cuerpo;
        $mail->send();
        $ok = true;
    } catch (MailException $e) {
        $detalle = $e->getMessage();
    } catch (\Throwable $e) {
        $detalle = $e->getMessage();
    }
} else {
    // ---- mail() de PHP (sin configurar SMTP) ----
    $cabeceras = [
        'From: Portfolio de figuras <no-reply@' . $dominio . '>',
        'Reply-To: ' . $email,
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
    ];
    $ok = mail($config['destino'], '=?UTF-8?B?' . base64_encode($asunto) . '?=', $cuerpo, implode("\r\n", $cabeceras));
    if (!$ok) {
        $detalle = 'mail() devolvió false';
    }
}

if (!$ok) {
    error_log('[contacto] No se pudo enviar: ' . $detalle);
    $respuesta = ['ok' => false, 'error' => 'envio'];
    if (!empty($config['depurar'])) {
        $respuesta['detalle'] = $detalle; // solo para diagnosticar; desactívalo después
    }
    responder(500, $respuesta);
}

@touch($marca);
responder(200, ['ok' => true]);
