# Portfolio de figuras (Angular 20 + Firebase)

Portfolio de esculturas, art toys y miniaturas hechas con Blender e impresión 3D.

## Arranque

```bash
npm install     # el package.json lleva el override de esbuild 0.23.1 (macOS Catalina)
npm ls esbuild  # debe mostrar 0.23.1 en todas las ramas
npm start
```

Sin tocar nada funciona con las piezas de `src/app/data/piezas-locales.ts` (fotos en `public/img/figuras/`).
No hace falta Firebase. Para añadir una pieza, copia sus fotos a `public/img/figuras/` y añade un bloque al array
(`tecnica` es opcional: si la rellenas aparece la «Ficha técnica»; los modelos `.glb` van en `public/models/`).

## Pasar a Firebase

1. Pega tu `firebaseConfig` en `src/environments/environment.ts` y `environment.development.ts`.
2. Pon `usarDatosDeEjemplo: false` en ambos.
3. Crea la colección `piezas` en Firestore con documentos con la misma forma que `PIEZAS_LOCALES`
   (`fecha` como Timestamp, `publicada: true`). Las URLs de imagen y de `modeloGlbUrl` pueden ser relativas
   (`img/...`, `models/...`) o de Firebase Storage.
4. Publica las reglas de `firestore.rules` (cambia `PEGA_AQUI_TU_UID` por tu UID) y pruébalas antes con el emulador.

## Formulario de contacto (envío por email)

El formulario envía los mensajes con `public/enviar-contacto.php` (se copia a la raíz del sitio al compilar).

- Con `ng serve` no hay PHP: el formulario **simula** el envío (`contactoEndpoint: ''` en `environment.development.ts`).
- En producción usa `contactoEndpoint: 'enviar-contacto.php'` (`environment.ts`) y necesita un servidor con PHP.
- **Para que el correo llegue de forma fiable, usa SMTP autenticado**: en el servidor, junto a `enviar-contacto.php`,
  crea `config-correo.php` copiando `config-correo.ejemplo.php` y rellena los datos de una cuenta de correo de tu dominio
  (servidor SMTP, usuario, contraseña) y el `destino`. Ese archivo lleva una contraseña: está en `.gitignore`, no lo subas a GitHub.
- Sin `config-correo.php` usa la función `mail()` de PHP, que en muchos hosting compartidos no llega o acaba en spam.
- Para diagnosticar, pon `'depurar' => true` en `config-correo.php`: la respuesta del POST (pestaña Red de las herramientas
  de desarrollo) incluirá el motivo del fallo. Desactívalo después.
- PHPMailer 6.12.0 (licencia LGPL 2.1, ver `public/phpmailer/LICENSE`) está incluido en `public/phpmailer/`.

## Tus propias piezas

- Renders y fotos: WebP/JPG optimizados, en `public/img/` o en Storage.
- Modelos 3D: exporta desde Blender como `.glb` (File → Export → glTF 2.0) a `public/models/`.

## Despliegue (carpeta o subcarpeta del servidor)

```bash
ng build --base-href /ruta-de-la-carpeta/
```

Las rutas de la app (`/galeria`, `/pieza/...`) necesitan que el servidor devuelva `index.html`
(en Apache, una regla de reescritura o `FallbackResource`).

## Estructura

```
src/app/
  models/pieza.ts            interfaz Pieza y categorías
  data/                      PiezasService (Firestore o datos locales) + piezas-locales.ts
  shared/                    tarjeta-pieza, visor-3d (<model-viewer>)
  features/                  home, galeria, pieza-detalle, proceso, contacto
```
