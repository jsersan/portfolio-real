# 🎨 PortfolioFiguras

Portfolio web de **figuras de arte modeladas con Blender e impresas en 3D**: esculturas, art toys, miniaturas y figuras personalizadas.

![Angular](https://img.shields.io/badge/Angular-20-DD0031?logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-AngularFire%2020-FFCA28?logo=firebase&logoColor=black)
![model-viewer](https://img.shields.io/badge/3D-%40google%2Fmodel--viewer-4285F4)
![Estado](https://img.shields.io/badge/estado-en%20desarrollo-orange)

🌐 **Demo en producción:** <https://txemaserrano.com/angular/portfolio/>

🌐 **app Real:** <https://txemaserrano.com/angular/figuras/>

---

## 📑 Índice

1. [Descripción](#-descripción)
2. [Características](#-características)
3. [Tecnologías](#-tecnologías)
4. [Requisitos previos](#-requisitos-previos)
5. [Instalación y puesta en marcha](#-instalación-y-puesta-en-marcha)
6. [Scripts disponibles](#-scripts-disponibles)
7. [Configuración de Firebase](#-configuración-de-firebase)
8. [Formulario de contacto (PHPMailer + SMTP de Gmail)](#-formulario-de-contacto-phpmailer--smtp-de-gmail)
9. [Modo claro / oscuro](#-modo-claro--oscuro)
10. [Estructura del repositorio](#-estructura-del-repositorio)
11. [Compilación y despliegue](#-compilación-y-despliegue)
12. [Tests](#-tests)
13. [Seguridad](#-seguridad)
14. [Hoja de ruta](#-hoja-de-ruta)
15. [Autoría y contacto](#-autoría-y-contacto)
16. [Licencia](#-licencia)

---

## 📖 Descripción

**PortfolioFiguras** es una aplicación web de una sola página (SPA) desarrollada con **Angular** y **Firebase** para mostrar un catálogo de figuras de arte creadas en **Blender** y fabricadas con **impresión 3D**.

El objetivo es ofrecer una galería visual cuidada donde cada pieza pueda explorarse con detalle, incluido un visor 3D interactivo, y un canal de contacto para encargos de figuras personalizadas.

### Tipos de piezas

| Categoría | Descripción |
|---|---|
| 🗿 Esculturas | Piezas de formato artístico y de exposición |
| 🧸 Art toys | Figuras de colección con diseño propio |
| 🔬 Miniaturas | Piezas de pequeño formato y alto detalle |
| ✏️ Figuras personalizadas | Encargos a medida |

---

## ✨ Características

- Galería de figuras organizada por tipo de pieza.
- Visor 3D interactivo mediante `@google/model-viewer` (web component).
- Datos y recursos alojados en **Firebase** (integración con `@angular/fire`).
- Reglas de seguridad de Firestore versionadas en el repositorio (`firestore.rules`).
- Formulario de contacto con envío de correo por **SMTP de Gmail** a través de **PHPMailer**.
- Diseño adaptable (responsive).
- Tema oscuro y soporte de modo claro/oscuro (ver [Modo claro / oscuro](#-modo-claro--oscuro)).

> 📸 **Capturas de pantalla**
> Añade aquí imágenes de la galería, del visor 3D y del formulario de contacto, por ejemplo:
>
> ```md
> ![Galería](docs/img/galeria.png)
> ![Visor 3D](docs/img/visor-3d.png)
> ```

---

## 🧰 Tecnologías

| Área | Tecnología | Versión (según `package.json`) |
|---|---|---|
| Framework | Angular (`@angular/core`, `common`, `router`, `forms`…) | `^20.3.0` |
| Backend como servicio | Firebase vía `@angular/fire` | `^20.1.1` |
| Visor 3D | `@google/model-viewer` | `^4.4.0` |
| Programación reactiva | RxJS | `~7.8.0` |
| Lenguaje | TypeScript | `~5.9.2` |
| Detección de cambios | zone.js | `~0.15.0` |
| CLI y *build* | `@angular/cli` / `@angular/build` | `^20.3.43` |
| Tests unitarios | Jasmine + Karma | Jasmine `~5.9.0`, Karma `~6.4.0` |
| Formato de código | Prettier (configurado en `package.json`) | — |
| Correo (servidor) | PHPMailer + SMTP de Gmail | — |
| Modelado y fabricación | Blender + impresión 3D | — |

> El proyecto se generó con **Angular CLI 20.3.43**.
> `package.json` incluye un `override` de **esbuild `0.23.1`**.

---

## ✅ Requisitos previos

- **Node.js 20.x** (el proyecto se ha desarrollado con Node `20.20.0`)
- **npm** (incluido con Node)
- **Angular CLI 20** (opcional si usas `npx`):

  ```bash
  npm install -g @angular/cli@20
  ```

- Una cuenta de **Firebase** con un proyecto creado (Firestore y, si lo usas, Storage/Authentication).
- Para el formulario de contacto en producción: hosting con **PHP** y **PHPMailer**.

---

## 🚀 Instalación y puesta en marcha

```bash
# 1. Clonar el repositorio
git clone https://github.com/jsersan/portfolio.git
cd portfolio

# 2. Instalar dependencias
npm install

# 3. Arrancar el servidor de desarrollo
npm start        # equivale a: ng serve
```

Abre el navegador en <http://localhost:4200/>. La aplicación se recarga automáticamente al modificar cualquier archivo fuente.

---

## 📜 Scripts disponibles

Definidos en `package.json`:

| Comando | Descripción |
|---|---|
| `npm start` | Servidor de desarrollo (`ng serve`) en `http://localhost:4200/` |
| `npm run build` | Compilación de producción (`ng build`) en `dist/` |
| `npm run watch` | Compilación en modo observador con configuración de desarrollo |
| `npm test` | Tests unitarios con Karma (`ng test`) |
| `npm run ng -- <comando>` | Acceso directo a la CLI de Angular |

### Generar código con Angular CLI

```bash
ng generate component nombre-del-componente
ng generate --help      # lista de esquemas disponibles
```

---

## 🔥 Configuración de Firebase

1. Crea un proyecto en la [consola de Firebase](https://console.firebase.google.com/).
2. Registra una **app web** y copia el objeto de configuración (`apiKey`, `authDomain`, `projectId`, etc.).
3. Colócalo en la configuración de la aplicación Angular, en el lugar donde se inicializa Firebase con `@angular/fire`
   (`provideFirebaseApp(...)`).
4. Activa los servicios que use el proyecto (Firestore y los que correspondan).
5. Despliega las reglas de seguridad incluidas en el repositorio:

   ```bash
   npm install -g firebase-tools
   firebase login
   firebase deploy --only firestore:rules
   ```

> ℹ️ La `apiKey` web de Firebase no es un secreto por sí misma, pero **la seguridad real depende de `firestore.rules`**. Revísalas antes de publicar.

---

## ✉️ Formulario de contacto (PHPMailer + SMTP de Gmail)

El formulario envía los mensajes por correo mediante un script PHP en el servidor que usa **PHPMailer** con el **SMTP de Gmail** y una **contraseña de aplicación**.

> Se descartó `mail()` de PHP porque los mensajes no llegaban a la bandeja de entrada.

### Cómo funciona

```
Formulario Angular ──POST──▶ enviar-contacto.php ──SMTP (Gmail)──▶ Bandeja de entrada
                                   │
                                   └── lee credenciales de config-correo.php (solo en el servidor)
```

### Configuración

1. En la cuenta de Google que enviará el correo, activa la **verificación en dos pasos** y genera una **contraseña de aplicación**.
2. Crea en el servidor un archivo `config-correo.php` con las credenciales SMTP. Ejemplo orientativo:

   ```php
   <?php
   // config-correo.php — SOLO en el servidor. NO subir a Git.
   return [
       'host'     => 'smtp.gmail.com',
       'port'     => 587,            // STARTTLS
       'username' => 'tu_cuenta@gmail.com',
       'password' => 'CONTRASEÑA_DE_APLICACIÓN',
       'to'       => 'destinatario@ejemplo.com',
   ];
   ```

3. Comprueba que `config-correo.php` está **excluido de Git** (ver [Seguridad](#-seguridad)).
4. Envía un mensaje de prueba desde el formulario desplegado.

> ⚠️ El ejemplo anterior es orientativo: adapta nombres de claves y estructura a tu `enviar-contacto.php` real.

---

## 🌗 Modo claro / oscuro

La aplicación se diseñó inicialmente con **tema oscuro**. El repositorio incluye el archivo `modo-claro-oscuro.patch`, con los cambios para añadir un **interruptor (slider) de modo claro/oscuro**.

Para aplicarlo (si aún no está integrado):

```bash
git apply --check modo-claro-oscuro.patch   # comprobar que aplica sin conflictos
git apply modo-claro-oscuro.patch           # aplicar el parche
```

Ideas de implementación habituales: variables CSS (`--bg`, `--text`, …) con un atributo `data-theme` en `<html>`, y persistencia de la elección en `localStorage`.

---

## 🗂️ Estructura del repositorio

```
portfolio/
├── .vscode/               # Configuración del editor
├── public/                # Recursos estáticos (imágenes, modelos 3D, favicon…)
├── src/                   # Código fuente de la aplicación Angular
├── .editorconfig          # Convenciones de formato del editor
├── .gitignore
├── LEEME.md               # Notas adicionales en español
├── README.md              # Este archivo
├── angular.json           # Configuración del workspace de Angular
├── firestore.rules        # Reglas de seguridad de Firestore
├── modo-claro-oscuro.patch# Parche del modo claro/oscuro
├── package.json
├── package-lock.json
├── tsconfig.json
├── tsconfig.app.json
└── tsconfig.spec.json
```

> 📝 Puedes ampliar el árbol de `src/app/` (componentes, servicios, modelos, rutas) para documentar la arquitectura interna.

---

## 📦 Compilación y despliegue

### Compilar

```bash
npm run build
```

Los artefactos se generan en `dist/`. La compilación de producción está optimizada para rendimiento y tamaño. En Angular 20 el resultado suele quedar en `dist/<nombre-del-proyecto>/browser`.

### Despliegue en un subdirectorio (ejemplo actual)

La versión publicada vive en `https://txemaserrano.com/angular/portfolio/`, así que hay que compilar con el `base href` correspondiente:

```bash
ng build --base-href /angular/portfolio/
```

Después, sube el contenido de la carpeta `browser` a `/angular/portfolio/` del servidor, junto con los archivos PHP del formulario de contacto.

> Si el hosting es Apache, añade un `.htaccess` que redirija las rutas al `index.html` para que el enrutador de Angular funcione al recargar.

---

## 🧪 Tests

```bash
npm test          # Karma + Jasmine
```

Para pruebas end-to-end (e2e):

```bash
ng e2e
```

Angular CLI no incluye un framework e2e por defecto; elige el que prefieras (Playwright, Cypress…).

---

## 🔒 Seguridad

- **Nunca** subas a Git credenciales SMTP, contraseñas de aplicación ni claves privadas.
- `config-correo.php` debe existir **solo en el servidor** y figurar en `.gitignore`:

  ```gitignore
  # Credenciales
  config-correo.php
  ```

- Revisa y endurece `firestore.rules` antes de cada despliegue.
- Valida y sanea los datos del formulario también en el lado del servidor (PHP).
- Si alguna contraseña de aplicación se publica por error, **revócala** en tu cuenta de Google y genera otra.

---

## 🗺️ Hoja de ruta

- [x] Esqueleto de la app con Angular 20 y Firebase
- [x] Despliegue en `txemaserrano.com/angular/portfolio/`
- [x] Formulario de contacto con PHPMailer y SMTP de Gmail
- [ ] Interruptor de modo claro/oscuro (parche `modo-claro-oscuro.patch`)
- [ ] Imágenes de ejemplo y fichas completas de cada figura
- [ ] Documentar la arquitectura interna de `src/app/`
- [ ] Añadir capturas de pantalla al README

---

## 👤 Autoría y contacto

**Txema Serrano** — [@jsersan](https://github.com/jsersan)

- 🌐 Web: <https://txemaserrano.com>
- 💼 Más proyectos: <https://github.com/jsersan?tab=repositories>
- ✉️ Contacto: mediante el formulario de la propia aplicación

---

## 📄 Licencia

Aún no se ha definido una licencia para este repositorio. Añade un archivo `LICENSE` (por ejemplo MIT) o indica que todos los derechos están reservados.

> Las imágenes y los modelos 3D de las figuras son obra del autor; conviene indicar expresamente las condiciones de uso (por ejemplo, **© todos los derechos reservados** o Creative Commons).
