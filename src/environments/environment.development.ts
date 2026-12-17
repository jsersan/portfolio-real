// Desarrollo (ng serve). Mismos valores que en environment.ts.
export const environment = {
  production: false,
  // true = usa las piezas de ejemplo de src/app/data (no necesita Firebase).
  // Cámbialo a false cuando tengas Firestore configurado y con datos.
  usarDatosDeEjemplo: true,
  // Vacío = el formulario simula el envío con `ng serve` (no hay PHP). En producción se usa el script PHP.
  contactoEndpoint: '',
  firebase: {
    apiKey: 'TU_API_KEY',
    authDomain: 'TU_PROYECTO.firebaseapp.com',
    projectId: 'TU_PROYECTO',
    storageBucket: 'TU_PROYECTO.firebasestorage.app',
    messagingSenderId: 'TU_SENDER_ID',
    appId: 'TU_APP_ID',
  },
};
