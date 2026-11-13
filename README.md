# actividad-ionic-react

Aplicación de gestión de clientes desarrollada con **Ionic Framework**, **React**, **TypeScript**, **Bootstrap** y **Supabase**.

## Tecnologías utilizadas

- **Ionic React** (`@ionic/react` v9)
- **React 19** + **TypeScript**
- **Vite** (entorno de desarrollo y empaquetado)
- **Supabase** (`@supabase/supabase-js`)
- **Bootstrap 5** (`bootstrap`)
- **React Router v6** (`@ionic/react-router`, `react-router-dom`)
- **Vitest** y **Playwright** para pruebas unitarias y E2E

## Estructura del proyecto

```text
src/
├── components/         # Componentes reutilizables
├── config/             # Configuración (Supabase, etc.)
├── interfaces/         # Definición de tipos e interfaces (Client)
├── pages/              # Vistas de la aplicación (Home, ClientsPage, NewClientPage, EditClientPage)
├── services/           # Servicios de acceso a datos (ClientsService)
└── theme/              # Variables y estilos globales de Ionic
```

## Requisitos previos

- **Node.js** (v18 o superior recomendado)
- **npm** o **Ionic CLI** (`npm install -g @ionic/cli`)

## Instalación y ejecución

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/NoeCB/actividad-ionic-react.git
   cd actividad-ionic-react
   ```

2. Instalar las dependencias:
   ```bash
   npm install
   ```

3. Configurar las variables de entorno en un archivo `.env` en la raíz del proyecto (si aplica para Supabase):
   ```env
   VITE_SUPABASE_URL=tu_url_de_supabase
   VITE_SUPABASE_ANON_KEY=tu_clave_anonima_de_supabase
   ```

4. Iniciar el servidor de desarrollo:
   ```bash
   npm run dev
   ```
   O usando Ionic CLI:
   ```bash
   ionic serve
   ```

## Scripts disponibles

- `npm run dev` — Inicia el servidor de desarrollo con Vite.
- `npm run build` — Compila la aplicación para producción en la carpeta `dist/`.
- `npm run preview` — Previsualiza la compilación de producción localmente.
- `npm run test:unit` — Ejecuta los tests unitarios con Vitest.
- `npm run test:e2e` — Ejecuta los tests E2E con Playwright.
- `npm run lint` — Ejecuta ESLint, comprobación de tipos y Prettier.
