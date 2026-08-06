# 🌴 Bilwi Turismo

**Aplicación Web para la Gestión y Promoción de Centros Turísticos y Recreativos en Bilwi, Puerto Cabezas — 2026.**

Proyecto académico universitario desarrollado en React + Vite + Tailwind CSS + Framer Motion + Leaflet. Sin base de datos ni backend: toda la información se carga desde archivos JSON locales y se persiste en `localStorage`.

---

## ✨ Características

- 🎨 Diseño moderno inspirado en Airbnb, Booking, Visit Nicaragua y Visit Costa Rica
- 🌊 Paleta caribeña: Azul Caribe, Verde Tropical, Arena y Blanco
- 📱 100% Responsive (móviles, tablets, escritorio)
- 🌙 Modo claro / oscuro
- 🗺️ Mapa interactivo con OpenStreetMap (Leaflet)
- 🔍 Búsqueda y filtros por categoría
- 💬 Comentarios con calificación (LocalStorage)
- 🖼️ Galería con carrusel y lightbox
- 📊 Panel administrativo simulado con estadísticas
- ⚡ Animaciones suaves con Framer Motion
- 🔝 Botón "Volver arriba" flotante

---

## 📁 Estructura del proyecto

```
kathia/
├── public/
│   ├── favicon.svg
│   └── images/                    Fotografías de destinos, hoteles y restaurantes
├── src/
│   ├── components/
│   │   ├── Navbar.jsx             Menú de navegación
│   │   ├── Hero.jsx               Sección hero con búsqueda
│   │   ├── Footer.jsx             Pie de página
│   │   ├── DestinoCard.jsx        Tarjeta de destino
│   │   ├── DestinoDetalle.jsx     Vista detalle con pestañas
│   │   ├── Comentarios.jsx        Sistema de comentarios + hook
│   │   ├── MapaInteractivo.jsx    Mapa Leaflet/OpenStreetMap
│   │   ├── SearchFilter.jsx       Buscador con filtros
│   │   ├── SectionHeader.jsx      Encabezados reutilizables
│   │   ├── Carrusel.jsx           Carrusel automático
│   │   ├── Modal.jsx              Ventana modal genérica
│   │   └── BackToTop.jsx          Botón volver arriba
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Destinos.jsx
│   │   ├── Gastronomia.jsx
│   │   ├── Hoteles.jsx
│   │   ├── Cultura.jsx
│   │   ├── Eventos.jsx
│   │   ├── Galeria.jsx
│   │   ├── Acerca.jsx
│   │   └── Admin.jsx
│   ├── data/
│   │   ├── destinos.json
│   │   ├── hoteles.json
│   │   ├── restaurantes.json
│   │   ├── eventos.json
│   │   ├── comentarios.json
│   │   ├── gastronomia.json
│   │   └── cultura.json
│   ├── context/
│   │   └── ThemeContext.jsx       Modo claro/oscuro
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── README.md                      Este archivo (Manual de instalación)
└── MANUAL_USUARIO.md              Manual de usuario
```

---

## 🛠️ Requisitos previos

- **Node.js** 18 o superior — [Descargar](https://nodejs.org)
- **npm** (incluido con Node.js)
- Navegador moderno (Chrome, Edge, Firefox)

Verifica la instalación:
```bash
node --version
npm --version
```

---

## 📦 Manual de Instalación

### Inicio rápido en Windows

1. Copia toda la carpeta del proyecto a la otra computadora.
2. Instala Node.js 18 o superior.
3. Haz doble clic en `INICIAR_BILWI.bat`.

En la primera ejecución, el iniciador instalará las dependencias y abrirá la
aplicación automáticamente. No abras `index.html` directamente: este proyecto
React debe ejecutarse mediante Vite.

### Versión portátil con doble clic

Para crear una versión que no necesita Node.js en la computadora de destino:

```bash
npm run portable
```

Después, copia la carpeta `dist/` completa. En la otra computadora solo hay que
hacer doble clic en `dist/index.html`. Las rutas usan navegación con `#` para
funcionar correctamente como archivos locales.

### Archivo único para teléfono

```bash
npm run mobile
```

Esto crea `Bilwi-Turismo-Movil.html`, con estilos, JavaScript e imágenes
incluidos en un solo archivo. Puede enviarse directamente al teléfono y abrirse
desde el administrador de archivos. El mapa requiere conexión a Internet.

### 1. Instalar dependencias

Abre la terminal en la carpeta del proyecto (`kathia/`) y ejecuta:

```bash
npm install
```

Esto instala React, React Router, Tailwind CSS, Framer Motion, Leaflet y todas las dependencias listadas en `package.json`.

### 2. Ejecutar en modo desarrollo

```bash
npm run dev
```

Vite abrirá automáticamente la aplicación en:
👉 **http://localhost:5173**

### 3. Compilar para producción (opcional)

```bash
npm run build
```

Esto genera la carpeta `dist/` lista para publicar en cualquier hosting estático (Netlify, Vercel, GitHub Pages, etc.).

### 4. Vista previa de la versión de producción

```bash
npm run preview
```

---

## 🧩 Solución de problemas

| Problema | Solución |
|----------|----------|
| `npm install` falla | Borrar `node_modules` y `package-lock.json`, reintentar |
| El mapa no carga | Verificar que tienes internet (Leaflet usa tiles de OpenStreetMap) |
| Las imágenes no se muestran | Confirmar que existen en `public/images/` |
| Puerto 5173 ocupado | Vite usará automáticamente el siguiente disponible |

---

## 📚 Tecnologías utilizadas

| Tecnología | Uso |
|------------|-----|
| **HTML5 / CSS3** | Estructura base y estilos |
| **JavaScript (ES2022)** | Lógica del front-end |
| **React 18** | Componentes y rutas |
| **React Router** | Navegación entre páginas |
| **Tailwind CSS** | Estilos utility-first |
| **Framer Motion** | Animaciones e interacciones |
| **Leaflet + React-Leaflet** | Mapa con OpenStreetMap |
| **Vite** | Build tool y servidor de desarrollo |

❌ **No utiliza:** MySQL, PostgreSQL, MongoDB, Firebase, Supabase, backend ni APIs de pago.

---

## 📝 Licencia

Proyecto académico — uso educativo libre.

**Bilwi Turismo © 2026** · Hecho con 💙 para el Caribe Norte de Nicaragua.
