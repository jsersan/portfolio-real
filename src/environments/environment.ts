// Producción. Sustituye los valores por los de tu app web en la consola de Firebase
// (Configuración del proyecto → Tus apps → Web → firebaseConfig).
export const environment = {
  production: true,
  // true = usa las piezas de ejemplo de src/app/data (no necesita Firebase).
  // Cámbialo a false cuando tengas Firestore configurado y con datos.
  usarDatosDeEjemplo: true,
  // Script PHP del servidor que envía el formulario por email (ver public/enviar-contacto.php).
  // Vacío = modo demostración: el formulario simula el envío.
  contactoEndpoint: 'enviar-contacto.php',
  firebase: {
    apiKey: 'TU_API_KEY',
    authDomain: 'TU_PROYECTO.firebaseapp.com',
    projectId: 'TU_PROYECTO',
    storageBucket: 'TU_PROYECTO.firebasestorage.app',
    messagingSenderId: 'TU_SENDER_ID',
    appId: 'TU_APP_ID',
  },
};
