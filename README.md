# LayoutRespon

Aplicación construida con **React Native + Expo** enfocada en mostrar un layout de perfil profesional con diseño tipo *Settings* en modo oscuro y comportamiento **responsive**.

## Características

- UI moderna inspirada en pantalla de configuración móvil.
- Sección de perfil con imagen, nombre y acceso rápido.
- Secciones de opciones en tarjetas con estilo consistente.
- Adaptación por breakpoints para distintos tamaños de pantalla.

## Breakpoints responsive

El proyecto adapta el layout según ancho de pantalla:

- **Teléfono vertical:** `375px`
- **Teléfono horizontal:** `667px`
- **Tablet:** `768px`
- **Desktop:** `1024px+`

## Tecnologías

- Expo `~54.0.33`
- React `19.1.0`
- React Native `0.81.5`

## Requisitos

- Node.js LTS
- npm o yarn
- Xcode (para iOS en macOS)

## Instalación

```bash
npm install
```

## Ejecución

Iniciar Metro:

```bash
npx expo start
```

Correr en iOS:

```bash
npx expo run:ios
```

Correr en Android:

```bash
npx expo run:android
```

Correr en Web:

```bash
npx expo start --web
```

## Estructura principal

```text
LayoutRespon/
├── App.js
├── components/
│   ├── Column.js
│   ├── Container.js
│   ├── ProfileHeader.js
│   └── Row.js
├── assets/
└── package.json
```

## Personalización rápida

- Imagen de perfil: actualiza el recurso usado en `App.js`.
- Textos del perfil/opciones: modifica los arreglos y textos en `App.js`.
- Reglas responsive: ajusta los breakpoints y estilos en `createStyles` dentro de `App.js`.

## Scripts disponibles

Desde `package.json`:

- `npm run start`
- `npm run ios`
- `npm run android`
- `npm run web`

## Autor

Proyecto de **Joseph Reynoso**.
