# Portafolio — Martín Durán Pardo

Portafolio personal y currículum vitae de Martín Ignacio Durán Pardo, estudiante de Ingeniería en Informática en la Universidad Bernardo O'Higgins.

Sitio estático sin dependencias de build.

**Sitio publicado:** <https://kuzub0.github.io/portafolio/>

## Vista local

Desde la raíz del proyecto:

```powershell
python -m http.server 8000
```

Luego abre <http://127.0.0.1:8000/>.

También puedes abrir `index.html` directamente en el navegador, aunque el servidor local reproduce mejor el comportamiento de producción.

## Estructura

```
.
├── index.html                  # Portafolio de una página
├── cv.html                     # CV web y fuente para el PDF
├── cv/
│   └── CV-Martin-Duran-Pardo.pdf
├── assets/
│   ├── css/
│   │   ├── styles.css          # Estilos del portafolio
│   │   └── cv.css              # Estilos del CV (pantalla e impresión)
│   ├── js/
│   │   └── main.js             # Navegación, filtros, modales y datos de proyectos
│   └── img/
│       ├── favicon.svg
│       ├── og-image.png
│       └── projects/           # Imágenes optimizadas en WebP + portada SVG
├── material/                   # Fuentes privadas (ignorado por Git)
└── README.md
```

## Secciones

- **Inicio:** presentación, enlaces y resumen del perfil.
- **Sobre mí:** formación, focos de interés y ficha rápida.
- **Proyectos:** seis proyectos con filtros por área y detalle en modal.
- **Stack:** lenguajes, backend, datos, IA, herramientas e IoT.
- **Trayectoria:** experiencia, formación y certificaciones.
- **Contacto:** email, LinkedIn, GitHub, teléfono y ubicación.
- **CV:** versión web (`cv.html`) y PDF descargable.

## Proyectos incluidos

1. MediTriage — API de apoyo al triage clínico (Python, FastAPI, Docker, Kubernetes).
2. ERP-TecElec — gestión de solicitudes técnicas (Java, Swing, JDBC, MySQL).
3. YOLO Manzanas — detección de calidad con YOLO26 (Python, Jupyter, Hugging Face).
4. Agente Titanic Qwen — asistente de IA agéntica (Python, Qwen3, scikit-learn, pandas).
5. Quiet System — monitor de ruido ambiental (ESP32, C++, MQTT, Node-RED).
6. Cactus y Rosas — tienda online de joyería (WordPress, WooCommerce, Hostinger).

## Actualizar el CV

El PDF se genera desde `cv.html` con el diálogo de impresión del navegador (Imprimir → Guardar como PDF, A4, sin encabezados ni pies).

También se puede generar desde la terminal con Microsoft Edge:

```powershell
& "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" `
  --headless --disable-gpu --no-pdf-header-footer `
  --print-to-pdf="cv\CV-Martin-Duran-Pardo.pdf" `
  "file:///D:/Proyectos/Portafolio/cv.html"
```

El diseño de impresión está en `assets/css/cv.css`, dentro de `@media print`.

## Publicar en GitHub Pages

1. Crea un repositorio y sube el contenido de esta carpeta (sin `material/`, que está en `.gitignore`).
2. En GitHub, entra a **Settings → Pages**.
3. En **Build and deployment**, selecciona **Deploy from a branch**.
4. Elige la rama `main` y la carpeta `/ (root)`.
5. Guarda y espera la publicación.

El archivo `.nojekyll` ya está incluido para que GitHub Pages sirva los archivos tal cual.

### Antes de publicar

- Reemplaza la URL relativa de `og:image` en `index.html` por una URL absoluta del sitio publicado (por ejemplo, `https://usuario.github.io/portafolio/assets/img/og-image.png`) para que las vistas previas sociales funcionen.

## Privacidad

La carpeta `material/` contiene documentos fuente y texto extraído del CV y certificados. Está excluida mediante `.gitignore` y no debe publicarse.
