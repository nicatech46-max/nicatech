# 📘 Manual de Usuario · Bilwi Turismo

Guía rápida para navegar y utilizar todas las funciones de la aplicación **Bilwi Turismo 2026**.

---

## 🧭 Menú principal

La barra superior te permite navegar entre todas las secciones:

| Sección | Qué encontrarás |
|---------|-----------------|
| **Inicio** | Hero con búsqueda, destinos destacados, cultura, mapa, gastronomía, eventos y CTA |
| **Destinos** | Catálogo completo con búsqueda, filtros y mapa |
| **Gastronomía** | Platos típicos del Caribe + restaurantes recomendados |
| **Hoteles** | Listado de hospedajes con servicios, precios y mapa |
| **Cultura** | Historia de Bilwi, cultura miskita, tradiciones, artesanías y música |
| **Eventos** | Agenda 2026 ordenada por fecha |
| **Galería** | Fotografías con carrusel y lightbox |
| **Acerca** | Información del proyecto y datos generales de Bilwi |

📌 En el footer también puedes acceder al **Panel administrativo** (`/admin`).

---

## 🌙 Modo oscuro

Pulsa el ícono 🌙 / ☀️ en la barra superior para cambiar entre tema claro y oscuro. La preferencia se guarda en tu navegador.

---

## 🔍 Búsqueda

### Desde la página principal
1. Escribe en la barra del Hero (ej. "playa", "muelle", "Krukira").
2. Pulsa **Explorar Destinos** y serás llevado a `/destinos` con tu búsqueda aplicada.

### Dentro de una sección
Cada catálogo (Destinos, Hoteles, Gastronomía, Eventos) tiene su propio buscador con:
- **Campo de búsqueda** por nombre, ubicación, etiquetas
- **Filtros por categoría** (Playas, Cultura, Naturaleza, Recreación, etc.)
- Contador en tiempo real de resultados

---

## 📍 Ver detalle de un destino

1. En **Inicio** o **Destinos**, haz clic en cualquier tarjeta.
2. Se abre un modal con 3 pestañas:
   - **Información** → descripción y etiquetas
   - **Detalles** → horario, precio, coordenadas, puntuación
   - **Comentarios** → reseñas y formulario para añadir uno

Para cerrar, pulsa la **✕** o haz clic fuera del modal.

---

## 💬 Sistema de comentarios

Dentro del detalle de un destino, ve a la pestaña **Comentarios** y:

1. Escribe tu **nombre**
2. Selecciona una **calificación** (1 a 5 estrellas)
3. Redacta tu **comentario**
4. Pulsa **Publicar comentario**

✅ Los comentarios se guardan en el `localStorage` de tu navegador y persistirán al recargar la página. Para borrar todos los comentarios manualmente abre la consola del navegador (F12) y ejecuta:

```js
localStorage.removeItem('bilwi-comentarios')
```

---

## 🗺️ Mapa interactivo

Encuentra mapas en las páginas **Inicio**, **Destinos** y **Hoteles**.

- Cada marcador 📍 representa un punto turístico
- Haz **clic** en un marcador para ver una tarjeta emergente con imagen, nombre, categoría y puntuación
- Puedes hacer **zoom** y arrastrar el mapa
- El mapa usa **OpenStreetMap** (sin claves API ni costo)

---

## 🖼️ Galería

En `/galeria` encontrarás:

- **Carrusel automático** con destinos destacados (cambia cada 4 segundos)
- **Filtros** por categoría (Cultura, Naturaleza, Gastronomía, Hospedaje, Recreación, Paisaje)
- **Lightbox**: haz clic en cualquier foto para verla a pantalla completa
- Pulsa **✕** o clic fuera para cerrar

---

## 📅 Eventos

En `/eventos` verás la agenda 2026 ordenada por fecha:

- King Pulanka
- Festival Gastronómico del Caribe
- Día de la Autonomía Costeña
- Feria Artesanal Miskita
- Torneo de Pesca Deportiva en Cayos Miskitos
- Noche Cultural Caribeña
- Carrera Bilwi 10K
- Festival del Coco

Filtra por categoría (Cultura, Gastronomía, Deporte, Cívico, Recreación).

---

## 📊 Panel administrativo

Accede desde el footer (link **Panel Administrativo**) o ve directamente a `/admin`.

Muestra:

- 📍 Total de destinos
- 🏨 Total de hoteles
- 🍤 Total de restaurantes
- 📅 Total de eventos
- 💬 Total de comentarios (LocalStorage)
- ⭐ Calificación promedio
- 📊 Destinos por categoría (barras animadas)
- 📝 Últimos comentarios
- 🏆 Top destinos por puntuación

---

## 📱 Diseño responsive

La aplicación se adapta automáticamente a:

- **Móviles** (< 640 px): menú hamburguesa, columnas verticales
- **Tablets** (640–1024 px): rejilla de 2 columnas
- **Escritorio** (> 1024 px): rejilla de 3 columnas y navegación horizontal

Prueba reducir la ventana del navegador para ver el cambio.

---

## ⬆️ Volver arriba

Cuando bajas más de 400 píxeles aparece un botón flotante azul en la esquina inferior derecha. Pulsa para subir al inicio con animación suave.

---

## 🌐 Idioma y referencias culturales

- La aplicación está en **Español**
- Incluye términos en **Miskito** ("Bilwi", "Liwa Mairin", "Yamni iwi", "King Pulanka")
- Datos turísticos basados en Puerto Cabezas, RACCN

---

## ❓ Preguntas frecuentes

**¿Necesito conexión a internet?**
Sí, para cargar el mapa (OpenStreetMap) y las tipografías de Google Fonts. El resto funciona offline.

**¿Mis comentarios se pierden si cierro el navegador?**
No, se guardan en `localStorage` y aparecerán la próxima vez que abras la app. Solo se borran si limpias los datos del navegador.

**¿Puedo agregar más destinos?**
Sí. Edita el archivo `src/data/destinos.json` y guarda. La aplicación recargará automáticamente.

**¿Puedo cambiar las imágenes?**
Sí. Coloca tus imágenes en `public/images/` y actualiza la ruta `"imagen"` en el JSON correspondiente.

---

## 🆘 Soporte

Para problemas técnicos consulta el **README.md** del proyecto o contacta al equipo desarrollador.

**Bilwi Turismo © 2026** — Hecho con 💙 para el Caribe Norte de Nicaragua 🌴
