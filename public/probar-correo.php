<?php
/**
 * DIAGNÓSTICO del envío de correo. Súbelo junto a enviar-contacto.php, ábrelo en el navegador
 * (https://tu-dominio/ruta/probar-correo.php) y BÓRRALO del servidor al terminar.
 * Envía un correo de prueba al `destino` configurado. No muestra la contraseña.
 */
use PHPMailer\PHPMailer\PHPMailer;

header('Content-Type: text/plain; charset=utf-8');
header('Cache-Control: no-store');

$config = ['smtp_host' => '', 'smtp_puerto' => 587, 'smtp_seguridad' => 'tls', 'smtp_usuario' => '',
           'smtp_clave' => '', 'remitente' => '', 'destino' => 'jsersan@gmail.com'];
$fichero = __DIR__ . '/config-correo.php';
$hayConfig = is_file($fichero);
$extra = null;
if ($hayConfig) {
    $extra = include $fichero;
    if (is_array($extra)) { $config = array_merge($config, $extra); }
}

echo "== Entorno ==\n";
echo 'PHP: ' . PHP_VERSION . "\n";
echo 'enviar-contacto.php: ' . (is_file(__DIR__ . '/enviar-contacto.php') ? 'sí' : 'NO') . "\n";
echo 'config-correo.php: ' . ($hayConfig ? 'sí' : 'NO (se usará mail())') . "\n";
if ($hayConfig) {
    echo '  modificado: ' . date('Y-m-d H:i:s', (int) filemtime($fichero)) . ', ' . filesize($fichero) . " bytes\n";
    if (is_array($extra)) {
        echo '  claves que contiene: ' . implode(', ', array_keys($extra)) . "\n";
        echo '  smtp_host ' . (($extra['smtp_host'] ?? '') === '' ? 'está VACÍO o no existe' : 'tiene valor') . "\n";
    } else {
        echo "  PROBLEMA: el archivo no devuelve un array (¿falta `return [ ... ];` o `<?php` al principio?)\n";
    }
}
$parecidos = array_map('basename', glob(__DIR__ . '/*orreo*') ?: []);
echo '  archivos con "correo" en esta carpeta: ' . implode(', ', $parecidos) . "\n";
echo 'carpeta phpmailer: ' . (is_file(__DIR__ . '/phpmailer/PHPMailer.php') ? 'sí' : 'NO') . "\n";
echo 'mail() disponible: ' . (function_exists('mail') ? 'sí' : 'NO') . "\n";
echo 'disable_functions: ' . (ini_get('disable_functions') ?: '(ninguna)') . "\n";
echo 'SMTP configurado: ' . ($config['smtp_host'] !== '' ? $config['smtp_host'] . ':' . $config['smtp_puerto'] . ' (' . $config['smtp_seguridad'] . '), usuario ' . $config['smtp_usuario'] : 'no') . "\n";
echo 'Destino: ' . $config['destino'] . "\n\n";

$asunto = 'Prueba de correo del portfolio';
$cuerpo = "Si lees esto, el envío funciona.\nFecha: " . date('c') . "\n";

if ($config['smtp_host'] !== '') {
    echo "== Envío por SMTP (con traza) ==\n";
    require __DIR__ . '/phpmailer/Exception.php';
    require __DIR__ . '/phpmailer/PHPMailer.php';
    require __DIR__ . '/phpmailer/SMTP.php';
    try {
        $mail = new PHPMailer(true);
        $mail->CharSet = 'UTF-8';
        $mail->isSMTP();
        $mail->SMTPDebug = 2;
        $mail->Debugoutput = function ($texto) { echo trim($texto) . "\n"; };
        $mail->Host = $config['smtp_host'];
        $mail->Port = (int) $config['smtp_puerto'];
        $mail->Timeout = 15;
        $mail->SMTPAuth = $config['smtp_usuario'] !== '';
        $mail->Username = $config['smtp_usuario'];
        $mail->Password = $config['smtp_clave'];
        if ($config['smtp_seguridad'] === 'ssl') { $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS; }
        elseif ($config['smtp_seguridad'] === 'tls') { $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS; }
        else { $mail->SMTPSecure = ''; $mail->SMTPAutoTLS = false; }
        $remitente = $config['remitente'] !== '' ? $config['remitente'] : $config['smtp_usuario'];
        $mail->setFrom($remitente, 'Portfolio de figuras');
        $mail->addAddress($config['destino']);
        $mail->Subject = $asunto;
        $mail->Body = $cuerpo;
        $mail->send();
        echo "\nRESULTADO: ENVIADO. Revisa la bandeja (y spam) de {$config['destino']}.\n";
    } catch (\Throwable $e) {
        echo "\nRESULTADO: ERROR -> " . $e->getMessage() . "\n";
    }
} else {
    echo "== Envío con mail() ==\n";
    $dominio = preg_replace('/^www\./', '', (string) ($_SERVER['SERVER_NAME'] ?? 'localhost'));
    $cab = "From: Portfolio de figuras <no-reply@$dominio>\r\nContent-Type: text/plain; charset=UTF-8";
    $ok = function_exists('mail') ? @mail($config['destino'], $asunto, $cuerpo, $cab) : false;
    $err = error_get_last();
    echo $ok
        ? "RESULTADO: mail() aceptó el mensaje (eso NO garantiza que llegue: revisa spam).\n"
        : "RESULTADO: mail() devolvió false. " . ($err ? $err['message'] : '') . "\n";
}
echo "\nRecuerda borrar este archivo del servidor.\n";