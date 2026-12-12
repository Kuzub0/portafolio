/* =========================================================
   Martín Durán Pardo — Portafolio
   Interacciones: navegación, filtros, modal y copiado.
   ========================================================= */

const PROJECTS = {
  meditriage: {
    kicker: "Backend · 2026",
    title: "MediTriage",
    meta: "Proyecto final · Equipo ESSIA · 4 integrantes",
    image: "assets/img/projects/meditriage-interfaz.webp",
    imageAlt: "Interfaz de demostración de MediTriage con formulario de paciente y resultado de triage",
    summary:
      "API de apoyo al triage clínico que sugiere una categoría ESI (1–5) a partir de síntomas y signos vitales, con una justificación legible y confirmación obligatoria de la enfermera.",
    problem:
      "La priorización manual en urgencias puede ser lenta y inconsistente. El objetivo es reducir el tiempo de clasificación y dejar trazabilidad de cada decisión sin reemplazar el criterio clínico.",
    role:
      "Formé parte del equipo ESSIA (4 integrantes). Mi participación incluyó API, interfaz, contenedores y despliegue, según el alcance del proyecto final de Taller de Ingeniería de Software.",
    highlights: [
      "Motor determinista rules-v0 con justificación legible y confirmación humana obligatoria.",
      "112 tests y 99,16 % de cobertura sobre main.py; contrato OpenAPI 3.1 con errores RFC 7807.",
      "Manifiestos Kubernetes, pipeline CI, imagen firmada con Cosign y política Kyverno en modo Enforce.",
      "Documentación de arquitectura, IA responsable, operación, SLOs y FinOps."
    ],
    tags: ["Python", "FastAPI", "Docker", "Kubernetes", "GitHub Actions", "OpenAPI"],
    links: [
      { label: "Ver repositorio", href: "https://github.com/equipo-essia/equipo-ESSIA-meditriage" }
    ]
  },
  erp: {
    kicker: "Backend · Datos · 2025",
    title: "ERP-TecElec",
    meta: "Proyecto universitario · Equipo de 4",
    image: "assets/img/projects/erp-cover.svg",
    imageAlt: "Interfaz de escritorio de ERP-TecElec con panel de solicitudes y tabla de incidencias",
    summary:
      "Sistema de gestión de solicitudes técnicas para una empresa eléctrica: alta de clientes e incidentes, asignación de técnicos, cambio de estados e historial persistido.",
    problem:
      "Centralizar el registro y seguimiento de fallas eléctricas —postes caídos, cortes de suministro o cableado— evitando pérdida de información y asignaciones inconsistentes.",
    role:
      "Formé parte del equipo de 4 integrantes. La versión publicada conserva la arquitectura original y suma mejoras de seguridad, transacciones, pruebas y documentación para el portafolio.",
    highlights: [
      "Login por roles: el gestor registra solicitudes y asigna técnicos; el técnico actualiza el estado.",
      "Persistencia MySQL/MariaDB con DAO + JDBC y operaciones transaccionales con rollback.",
      "Contraseñas con PBKDF2-HMAC-SHA256 y migración automática desde texto plano.",
      "11 pruebas JUnit, configuración por variables de entorno y documentación técnica."
    ],
    tags: ["Java", "Swing", "JDBC", "MySQL", "JUnit"],
    links: [
      { label: "Ver repositorio", href: "https://github.com/DrrFunky/ERP-TecElec" }
    ]
  },
  yolo: {
    kicker: "Datos & IA · 2026",
    title: "YOLO Manzanas",
    meta: "Evaluación 03 · Equipo de 3",
    image: "assets/img/projects/yolo-deteccion.webp",
    imageAlt: "Detecciones de manzanas sanas y dañadas generadas por el modelo YOLO26",
    summary:
      "Detector de calidad de manzanas con YOLO26: clasifica manzanas sanas y dañadas en imágenes y video, con una demo web pública para probar el modelo.",
    problem:
      "Automatizar una inspección visual que suele hacerse a mano, entregando una herramienta accesible para detectar daños y evaluar el desempeño del modelo.",
    role:
      "Formé parte del equipo de 3 integrantes. El proyecto incluyó fine-tuning, evaluación con métricas y publicación de una demo en Hugging Face Spaces.",
    highlights: [
      "Fine-tuning de YOLO26 sobre el dataset Apple Sorting v2.",
      "mAP50 0,687 · mAP50-95 0,474 · precisión 0,592 · recall 0,697 en test.",
      "Demo web publicada en Hugging Face Spaces para probar imágenes.",
      "Notebook reproducible y ejemplos de detección en imágenes y video."
    ],
    tags: ["Python", "YOLO26", "Jupyter", "Hugging Face", "Roboflow"],
    links: [
      { label: "Ver repositorio", href: "https://github.com/DrrFunky/yolo-manzanas-LMA" },
      { label: "Probar demo", href: "https://huggingface.co/spaces/DrrFunky/yolo-manzanas" }
    ]
  },
  titanic: {
    kicker: "Datos & IA · 2026",
    title: "Agente Titanic Qwen",
    meta: "Proyecto de IA agéntica · Equipo UBO–UPSJB · 4 integrantes",
    image: "assets/img/projects/titanic-agent-cover.svg",
    imageAlt: "Interfaz del agente Titanic Qwen con herramientas, conversación y gráfico de supervivencia",
    summary:
      "Agente de IA construido sobre Qwen3-1.7B que responde preguntas sobre los datos del Titanic, entrena y compara modelos de clasificación, estima la supervivencia de pasajeros y deja una bitácora de cada herramienta que usa.",
    problem:
      "Explorar en lenguaje natural qué factores influyeron en la supervivencia del Titanic, con respuestas trazables, comparaciones honestas frente a adivinar y sin ocultar las limitaciones de los modelos.",
    role:
      "Formé parte del equipo de 4 integrantes (UBO–UPSJB). Trabajé en el código del agente, la definición de herramientas, la limpieza de datos, el entrenamiento de modelos y el análisis de resultados y de seguridad.",
    highlights: [
      "Herramientas para describir la tabla, calcular tasas de supervivencia, graficar, entrenar modelos y predecir pasajeros.",
      "Bosque aleatorio y regresión logística con accuracy 0,798 en test: unos 20 puntos sobre adivinar siempre la clase mayoritaria (0,596).",
      "Escenario de prompt injection con telegramas: el candado en código (lista blanca) bloquea destinos no autorizados aunque el modelo falle.",
      "Bitácora reproducible de cada prueba con herramientas, argumentos y resultados; análisis de errores y límites del modelo."
    ],
    tags: ["Python", "Qwen3", "scikit-learn", "Pandas", "Jupyter", "Prompt injection"],
    links: []
  },
  quiet: {
    kicker: "IoT · 2026",
    title: "Quiet System",
    meta: "Curso de Robótica · Equipo de 4",
    image: "assets/img/projects/quiet-dashboard.webp",
    imageAlt: "Dashboard de Node-RED con el historial y gráfico de alertas de ruido",
    summary:
      "Monitor de ruido ambiental con ESP32, sensor KY-037, pantalla LCD y LED RGB. Publica alertas por MQTT y las visualiza en un dashboard de Node-RED.",
    problem:
      "Medir y registrar el nivel de ruido en un espacio para detectar exceso de volumen, generar evidencia histórica y habilitar acciones remotas.",
    role:
      "Formé parte del equipo de 4 integrantes. El proyecto integró firmware, hardware, comunicación MQTT y un dashboard para operar el dispositivo.",
    highlights: [
      "Lectura del sensor KY-037 con filtrado exponencial y clasificación en 3 estados.",
      "Alertas visuales en LCD y LED RGB; publicación de eventos por MQTT.",
      "Dashboard Node-RED con gráfico en vivo, reinicio remoto y descarga de historial en .txt.",
      "Documentación de hardware, configuración, instalación y mejoras futuras."
    ],
    tags: ["ESP32", "C++", "MQTT", "Node-RED", "IoT"],
    links: [
      { label: "Ver repositorio", href: "https://github.com/DrrFunky/quiet-system" }
    ]
  },
  cactus: {
    kicker: "Tienda online · 2026",
    title: "Cactus y Rosas",
    meta: "Sitio en producción · cactusyrosas.cl",
    image: "assets/img/projects/cactus-about.webp",
    imageAlt: "Fotografía de joyería artesanal del sitio Cactus y Rosas",
    summary:
      "Tienda online de joyería artesanal con catálogo, carrito y checkout, publicada en producción con dominio propio.",
    problem:
      "Llevar un emprendimiento de joyería a un canal digital propio, con una experiencia de compra simple y una identidad visual cuidada.",
    role:
      "Configuración del sitio en WordPress + WooCommerce sobre Hostinger: plantilla, catálogo, carrito, checkout, contenido y ajustes de diseño con el editor visual.",
    highlights: [
      "WordPress + WooCommerce con catálogo de productos, carrito y checkout.",
      "Plantilla responsive y navegación orientada a la compra.",
      "Integración con WhatsApp e Instagram para atención y pedidos.",
      "Dominio propio, hosting y certificado SSL."
    ],
    tags: ["WordPress", "WooCommerce", "Hostinger"],
    links: [
      { label: "Visitar sitio", href: "https://cactusyrosas.cl" }
    ]
  }
};

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* -----------------------------
   Header y navegación
   ----------------------------- */

const header = document.getElementById("site-header");
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.getElementById("nav-menu");

function updateHeader() {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 18);
}

function closeMenu() {
  if (!navToggle || !navMenu) return;
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Abrir menú");
  navMenu.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Abrir menú" : "Cerrar menú");
    navMenu.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", (event) => {
    if (!navMenu.classList.contains("is-open")) return;
    if (navMenu.contains(event.target) || navToggle.contains(event.target)) return;
    closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 820) closeMenu();
  });
}

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

/* -----------------------------
   Sección activa en la navegación
   ----------------------------- */

const navLinks = Array.from(document.querySelectorAll(".nav-link"));
const sections = Array.from(document.querySelectorAll("main section[id]"));

if ("IntersectionObserver" in window && navLinks.length && sections.length) {
  const activeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          const isActive = link.getAttribute("href") === activeId;
          link.classList.toggle("is-active", isActive);
          if (isActive) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    },
    { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
  );

  sections.forEach((section) => activeObserver.observe(section));
}

/* -----------------------------
   Reveal on scroll
   ----------------------------- */

const revealElements = Array.from(document.querySelectorAll(".reveal"));

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
  revealElements.forEach((element) => element.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );

  revealElements.forEach((element) => revealObserver.observe(element));
}

/* -----------------------------
   Filtros de proyectos
   ----------------------------- */

const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
const projectCards = Array.from(document.querySelectorAll(".project-card[data-category]"));

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });

    projectCards.forEach((card) => {
      const categories = (card.dataset.category || "").split(/\s+/);
      const isVisible = filter === "all" || categories.includes(filter);
      card.hidden = !isVisible;

      if (isVisible && filter !== "all" && !prefersReducedMotion && card.animate) {
        card.animate(
          [
            { opacity: 0, transform: "translateY(9px)" },
            { opacity: 1, transform: "translateY(0)" }
          ],
          { duration: 260, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)" }
        );
      }
    });
  });
});

/* -----------------------------
   Modal de proyecto
   ----------------------------- */

const dialog = document.getElementById("project-dialog");
const dialogImage = document.getElementById("dialog-image");
const dialogKicker = document.getElementById("dialog-kicker");
const dialogTitle = document.getElementById("dialog-title");
const dialogMeta = document.getElementById("dialog-meta");
const dialogSummary = document.getElementById("dialog-summary");
const dialogProblem = document.getElementById("dialog-problem");
const dialogRole = document.getElementById("dialog-role");
const dialogHighlights = document.getElementById("dialog-highlights");
const dialogTags = document.getElementById("dialog-tags");
const dialogLinks = document.getElementById("dialog-links");
const dialogClose = dialog ? dialog.querySelector("[data-close-dialog]") : null;

function openProject(slug) {
  const project = PROJECTS[slug];
  if (!project || !dialog) return;

  dialogImage.src = project.image;
  dialogImage.alt = project.imageAlt;
  dialogKicker.textContent = project.kicker;
  dialogTitle.textContent = project.title;
  dialogMeta.textContent = project.meta;
  dialogSummary.textContent = project.summary;
  dialogProblem.textContent = project.problem;
  dialogRole.textContent = project.role;

  dialogHighlights.replaceChildren();
  project.highlights.forEach((highlight) => {
    const item = document.createElement("li");
    item.textContent = highlight;
    dialogHighlights.appendChild(item);
  });

  dialogTags.replaceChildren();
  project.tags.forEach((tag) => {
    const item = document.createElement("li");
    item.textContent = tag;
    dialogTags.appendChild(item);
  });

  dialogLinks.replaceChildren();
  project.links.forEach((link) => {
    const anchor = document.createElement("a");
    anchor.className = "btn btn-secondary btn-sm";
    anchor.href = link.href;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    anchor.textContent = link.label;
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";
    anchor.appendChild(document.createTextNode(" "));
    anchor.appendChild(arrow);
    dialogLinks.appendChild(anchor);
  });

  const content = dialog.querySelector(".dialog-content");
  if (content) content.scrollTop = 0;

  if (!dialog.open) {
    dialog.showModal();
    document.body.classList.add("modal-open");
  }

  if (dialogClose) {
    window.requestAnimationFrame(() => dialogClose.focus({ preventScroll: true }));
  }
}

if (dialog) {
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("button[data-project]");
    if (trigger) openProject(trigger.dataset.project);
  });

  if (dialogClose) {
    dialogClose.addEventListener("click", () => dialog.close());
  }

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener("close", () => {
    document.body.classList.remove("modal-open");
  });
}

/* -----------------------------
   Copiar email
   ----------------------------- */

async function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below.
    }
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.top = "0";
  textarea.style.left = "-9999px";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }

  textarea.remove();
  return copied;
}

const copyButton = document.querySelector("[data-copy-email]");
const copyFeedback = document.querySelector(".copy-feedback");

if (copyButton && copyFeedback) {
  copyButton.addEventListener("click", async () => {
    const email = copyButton.dataset.email || "martinignacioduranpardo@gmail.com";
    const copied = await copyToClipboard(email);
    copyFeedback.textContent = copied
      ? "Email copiado al portapapeles."
      : "No se pudo copiar. Puedes escribirme directo desde el botón de email.";
    window.setTimeout(() => {
      copyFeedback.textContent = "";
    }, 4200);
  });
}
