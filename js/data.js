// Contenido del portfolio. Los textos son { es, en }.
// Cada proyecto lleva su color (accent): la página cambia de tono al pasar por él.

export const PROFILE = {
  name: "Sergio García López",
  role: { es: "Software Engineer", en: "Software Engineer" },
  lead: {
    es: "Cofundador y CTO de Clinily e ingeniero de software en Fourvenues. Construyo productos de principio a fin y sistemas de agentes de IA que entregan trabajo real.",
    en: "Co-Founder & CTO at Clinily and Software Engineer at Fourvenues. I build products end to end, and AI agent systems that ship real work.",
  },
  location: { es: "València, España", en: "València, Spain" },
  email: "sergiogarlo12@gmail.com",
  phone: { display: "+34 611 047 378", tel: "+34611047378" },
  links: [
    { label: "GitHub", href: "https://github.com/sergiosoftdev" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/sergiosoftdev/" },
  ],
};

// Índice del hero: qué hago ahora mismo. target = id del caso o sección.
export const NOW = [
  { name: "Clinily", what: { es: "Cofundador y CTO", en: "Co-Founder & CTO" }, target: "clinily", accent: "clinily" },
  { name: "Fourvenues", what: { es: "Ingeniero de software", en: "Software Engineer" }, target: "fourvenues", accent: "fourvenues" },
  { name: "Motionily", what: { es: "Proyecto personal", en: "Personal project" }, target: "motionily", accent: "motionily" },
  { name: "steamac", what: { es: "Open source", en: "Open source" }, target: "steamac", accent: "steamac" },
];

// Trabajo profesional: casos grandes, lo primero de la página. Fuente: CV 2026 (dic.)
export const PRO = [
  {
    id: "clinily",
    accent: "clinily",
    name: "Clinily",
    logo: "img/clinily-logo.png",
    role: { es: "Cofundador y CTO · 2025 — hoy", en: "Co-Founder & CTO · 2025 — now" },
    tagline: {
      es: "Plataforma SaaS para gestionar clínicas y negocios sanitarios, en producción con clínicas reales.",
      en: "SaaS platform for running clinics and healthcare businesses, in production with real clinics.",
    },
    intro: {
      es: "Diseñé y desarrollé todo el producto como único ingeniero: el backend multi-tenant, la web para el personal de las clínicas y la app nativa de iOS. Agenda, pacientes, facturación, pagos y videoconsulta, y un sistema de agentes de IA que mantiene la plataforma sana sin que nadie tenga que mirar.",
      en: "I designed and built the whole product as its only engineer: the multi-tenant backend, the web app for clinic staff and the native iOS app. Scheduling, patients, invoicing, payments and video consultations, plus a system of AI agents that keeps the platform healthy without anyone watching.",
    },
    // Sin capturas: las olas de Clinily (fluid-glow.js) acompañan al caso desde abajo de la pantalla
    media: [],
    flow: { es: ["Error en producción", "Incidencia", "Agente autor", "Agente revisor", "beta", "Salida semanal"], en: ["Production error", "Issue", "Author agent", "Reviewer agent", "beta", "Weekly release"] },
    highlights: [
      {
        value: "50 → 2",
        label: {
          es: "fallos por semana desde que los agentes arreglan, revisan y aprenden de los bugs",
          en: "failures a week since agents fix, review and learn from bugs",
        },
      },
      {
        value: "1",
        label: {
          es: "ingeniero para todo el producto: backend, web, iOS, infraestructura y despliegue",
          en: "engineer for the whole product: backend, web, iOS, infrastructure and deployment",
        },
      },
    ],
    points: [
      {
        title: { es: "Contingencia de bugs automática", en: "Automatic bug contingency" },
        text: {
          es: "Cada error de producción se captura con su huella y abre una incidencia. Cada hora, un agente autor la investiga, la reproduce con un test y abre el PR; otro agente revisor, con contexto limpio, lo revisa y lo mergea. Facturación, permisos y datos de salud pasan una revisión reforzada, y si un arreglo provoca una regresión en 48 h se revierte solo.",
          en: "Every production error is captured with its fingerprint and opens an issue. Every hour an author agent investigates it, reproduces it with a test and opens the PR; a reviewer agent with a clean context reviews and merges it. Billing, permissions and health data get a stricter review, and a fix that causes a regression within 48 h is reverted automatically.",
        },
      },
      {
        title: { es: "Automejora recursiva (RSI)", en: "Recursive self-improvement (RSI)" },
        text: {
          es: "El sistema aprende de sí mismo: mantiene un catálogo de patrones de fallo y de lecciones propias, a la tercera vez que aparece un patrón abre una tarea para hacer imposible esa clase de fallo, y cada lunes revisa qué arreglos aguantaron en producción. Los fallos bajaron de más de 50 por semana a 2; la puerta humana es la salida semanal a producción.",
          en: "The system learns from itself: it keeps a catalogue of failure patterns and its own lessons, opens a task to make a whole class of failure impossible the third time a pattern shows up, and every Monday checks which fixes held in production. Failures dropped from over 50 a week to 2; the human gate is the weekly production release.",
        },
      },
      {
        title: { es: "Multi-tenant con permisos", en: "Multi-tenant with permissions" },
        text: {
          es: "Un único backend en NestJS y MongoDB que aísla los datos de cada clínica y controla el acceso por rol dentro de ella.",
          en: "A single NestJS and MongoDB backend that isolates each clinic's data and controls access by role within it.",
        },
      },
      {
        title: { es: "Facturación Verifactu", en: "Verifactu invoicing" },
        text: {
          es: "Facturación electrónica conforme a la normativa Verifactu de la AEAT, con registros de facturas encadenados mediante hash y reintentos automáticos.",
          en: "Electronic invoicing compliant with Spain's Verifactu / AEAT regulation, with hash-chained invoice records and automatic retries.",
        },
      },
      {
        title: { es: "Datos de salud cifrados", en: "Encrypted health data" },
        text: {
          es: "Cifrado en reposo de los datos personales y de salud con KMS, índices ciegos para poder buscar sin descifrar y registro de auditoría de cada acción sensible.",
          en: "Encryption at rest of personal and health data with KMS, blind indexes to search without decrypting, and an audit log of every sensitive action.",
        },
      },
      {
        title: { es: "Pagos y tiempo real", en: "Payments and real time" },
        text: {
          es: "Cobros online con Square y un sistema de eventos con Server-Sent Events que actualiza las citas en directo en todas las pantallas.",
          en: "Online payments with Square and a Server-Sent Events system that updates appointments live on every screen.",
        },
      },
      {
        title: { es: "Web, iOS y entrega", en: "Web, iOS and delivery" },
        text: {
          es: "App web en Angular para el personal, app nativa de iOS en SwiftUI y todo el pipeline de CI/CD en GitLab hasta producción en Vercel.",
          en: "Angular web app for staff, native iOS app in SwiftUI, and the whole GitLab CI/CD pipeline through to production on Vercel.",
        },
      },
    ],
    stack: ["NestJS", "MongoDB", "Angular", "SwiftUI", "AI agents", "Square", "SSE", "KMS", "GitLab CI", "Vercel"],
    links: [{ label: "clinily.es", href: "https://www.clinily.es" }],
  },
  {
    id: "fourvenues",
    accent: "fourvenues",
    name: "Fourvenues",
    logo: "img/fourvenues-logo.png",
    logoInvert: true,
    award: {
      value: "#3",
      label: {
        es: "Tercera empresa tecnológica de más rápido crecimiento de España · Deloitte Technology Fast 50",
        en: "Third fastest-growing tech company in Spain · Deloitte Technology Fast 50",
      },
    },
    role: { es: "Ingeniero de software · 2025 — hoy", en: "Software Engineer · 2025 — now" },
    tagline: {
      es: "Plataforma de venta de entradas y gestión para eventos y ocio nocturno.",
      en: "Ticketing and management platform for events and nightlife.",
    },
    intro: {
      es: "Diseñé y desarrollé FV Loop, un sistema multiagente que coge tickets de Jira por su cuenta y los entrega como Merge Requests listas para revisar. Además llevo la arquitectura de la librería de componentes que usan todos los productos, su rendimiento y los estándares con los que trabaja el equipo.",
      en: "I designed and built FV Loop, a multi-agent system that picks up Jira tickets on its own and delivers them as review-ready Merge Requests. I also own the architecture of the component library every product uses, its performance and the standards the team works by.",
    },
    media: [],
    highlights: [
      {
        value: "200+",
        label: {
          es: "tareas al mes que FV Loop entrega como Merge Requests de GitLab",
          en: "tasks a month that FV Loop delivers as GitLab Merge Requests",
        },
      },
      {
        value: "70 %",
        label: {
          es: "de esas Merge Requests se mergean sin cambios",
          en: "of those Merge Requests are merged without changes",
        },
      },
      {
        value: "90 %",
        label: {
          es: "de la documentación y las demos, automatizadas con agentes de IA",
          en: "of documentation and demos, automated with AI agents",
        },
      },
    ],
    points: [
      {
        title: { es: "FV Loop: tickets que se programan solos", en: "FV Loop: tickets that code themselves" },
        text: {
          es: "Un sistema multiagente que coge tickets de Jira y los entrega como Merge Requests de GitLab listas para revisar: más de 200 tareas al mes, con un 70 % mergeado sin cambios.",
          en: "A multi-agent system that takes Jira tickets and delivers them as review-ready GitLab Merge Requests: over 200 tasks a month, 70% merged without changes.",
        },
      },
      {
        title: { es: "Agentes con todo el contexto", en: "Agents with full context" },
        text: {
          es: "Conectados a Jira, GitLab, Notion, Figma y Slack mediante servidores MCP, para que trabajen con el contexto de producto y diseño y avisen al equipo de incidencias y bloqueos.",
          en: "Connected to Jira, GitLab, Notion, Figma and Slack through MCP servers, so they work with product and design context and alert the team about incidents and blockers.",
        },
      },
      {
        title: { es: "Un sistema que se mejora a sí mismo", en: "A system that improves itself" },
        text: {
          es: "Evals automáticas puntúan cada ejecución y el sistema se abre sus propias tareas de mejora en Notion y los pull requests que las resuelven.",
          en: "Automatic evals score every run, and the system opens its own improvement tasks in Notion and the pull requests that solve them.",
        },
      },
      {
        title: { es: "Librería de componentes", en: "Component library" },
        text: {
          es: "Responsable de su arquitectura, con Secondary Entry Points para garantizar modularidad, consistencia de diseño y rendimiento en varios productos.",
          en: "I own its architecture, using Secondary Entry Points for modularity, design consistency and performance across several products.",
        },
      },
      {
        title: { es: "Rendimiento y estándares", en: "Performance and standards" },
        text: {
          es: "Patrones reactivos con Angular Signals y RxJS, y estándares globales para formularios complejos y design tokens que reducen deuda técnica y aceleran al equipo.",
          en: "Reactive patterns with Angular Signals and RxJS, and global standards for complex forms and design tokens that cut technical debt and speed up the team.",
        },
      },
      {
        title: { es: "Releases y diseño automatizados", en: "Automated releases and design" },
        text: {
          es: "Pipelines de GitLab con Semantic Release, changelogs y avisos en Slack en cada release (un 90 % menos de tiempo perdido), y traspaso de diseño con Claude Code y Figma MCP para que los diseñadores se centren en lo creativo.",
          en: "GitLab pipelines with Semantic Release, changelogs and Slack notices on every release (90% less time lost), and a design handoff with Claude Code and Figma MCP so designers can focus on creative work.",
        },
      },
    ],
    stack: ["Angular", "TypeScript", "Signals", "RxJS", "Multi-agent", "MCP", "Evals", "Jira", "GitLab CI", "Figma"],
    links: [{ label: "fourvenues.com", href: "https://www.fourvenues.com" }],
  },
];

// Proyectos personales y open source: tarjetas compactas, después del trabajo profesional
export const PERSONAL = [
  {
    id: "motionily",
    accent: "motionily",
    name: "Motionily",
    icon: "img/motionily-icon.png",
    role: { es: "Creador · open source (MIT) · 2026", en: "Creator · open source (MIT) · 2026" },
    tagline: {
      es: "El editor de vídeo donde tu agente de IA hace los motion graphics.",
      en: "The video editor where your AI agent makes the motion graphics.",
    },
    intro: {
      es: "Cualquier agente con MCP (Claude Code, Codex, Gemini CLI, Cursor…) construye la animación y edita el metraje; tú ves cada cambio renderizarse en directo en tu GPU, lo retocas a mano y dejas comentarios en un instante del vídeo para que el agente itere.",
      en: "Any MCP agent (Claude Code, Codex, Gemini CLI, Cursor…) builds the animation and edits the footage; you watch every change render live on your GPU, tweak it by hand and pin feedback to a moment so the agent iterates.",
    },
    media: [
      { src: "img/motionily-pro.jpg", alt: { es: "Modo Pro: visor, línea de tiempo por capas y controles de efectos", en: "Pro mode: viewer, layer timeline and effect controls" }, wide: true },
      { src: "img/motionily-simple.jpg", alt: { es: "Modo Simple: vista previa y caja de petición fijada al instante actual", en: "Simple mode: preview and a request box pinned to the current moment" } },
      { src: "img/motionily-edit.jpg", alt: { es: "Modo Edit: biblioteca de medios, timeline multipista y panel del agente", en: "Edit mode: media bin, multitrack timeline and agent panel" } },
    ],
    flow: ["Agent", "MCP", "NestJS API", "React editor", "Rust / wgpu"],
    points: [
      {
        title: { es: "Motor de render propio", en: "Own render engine" },
        text: {
          es: "Rust y wgpu, compilado a WebAssembly (WebGPU/WebGL2) para el navegador y nativo (Metal/DirectX 12) en la app de escritorio Tauri: texto, vectores, vídeo, 3D glTF con esqueletos, cámaras, partículas y shaders WGSL. Exporta hasta 4K en H.264, HEVC 10-bit y ProRes.",
          en: "Rust and wgpu, compiled to WebAssembly (WebGPU/WebGL2) for the browser and native (Metal/DirectX 12) in the Tauri desktop app: text, vectors, video, glTF 3D with skeletons, cameras, particles and WGSL shaders. Exports up to 4K in H.264, HEVC 10-bit and ProRes.",
        },
      },
      {
        title: { es: "Servidor MCP para que el agente no adivine", en: "An MCP server so the agent never guesses" },
        text: {
          es: "Operaciones atómicas sobre la escena, un análisis que devuelve la corrección exacta (encuadre, contraste WCAG, zonas seguras de TikTok y Reels) y un bucle de autorrevisión. Funciona con Claude Code, Codex, Cursor o cualquier cliente MCP.",
          en: "Atomic scene operations, an analysis that returns the exact fix (framing, WCAG contrast, TikTok and Reels safe zones) and a self-review loop. Works with Claude Code, Codex, Cursor or any MCP client.",
        },
      },
      {
        title: { es: "API y audio", en: "API and audio" },
        text: {
          es: "NestJS sobre MongoDB o sobre un único fichero SQLite gracias a un driver propio para Mongoose; mezcla de audio con medición de loudness (ITU BS.1770) y decodificación con WebCodecs y ffmpeg.",
          en: "NestJS on MongoDB or on a single SQLite file thanks to a custom Mongoose driver; audio mixing with loudness metering (ITU BS.1770) and decoding with WebCodecs and ffmpeg.",
        },
      },
      {
        title: { es: "Métricas de redes en el timeline", en: "Social metrics on the timeline" },
        text: {
          es: "Integración con Instagram, TikTok y YouTube para traer las métricas de los vídeos publicados y marcar en el timeline el momento en que la audiencia abandona.",
          en: "Instagram, TikTok and YouTube integration that pulls the metrics of published videos and marks on the timeline the moment the audience drops off.",
        },
      },
    ],
    stack: ["Rust", "wgpu", "WASM", "WGSL", "TypeScript", "React", "NestJS", "SQLite", "Tauri", "MCP", "ffmpeg"],
    links: [
      { label: "GitHub", href: "https://github.com/sergiosoftdev/motionily" },
      { label: "Releases", href: "https://github.com/sergiosoftdev/motionily/releases" },
      { label: "@motionily", href: "https://instagram.com/motionily" },
    ],
  },
  {
    id: "steamac",
    accent: "steamac",
    name: "steamac",
    icon: "img/steamac-icon.png",
    role: { es: "Contribuidor · open source · 2026", en: "Contributor · open source · 2026" },
    tagline: {
      es: "El SteamOS oficial de Valve para ARM64, en una máquina virtual ligera en Apple Silicon.",
      en: "Valve's official ARM64 SteamOS, in a lightweight virtual machine on Apple Silicon.",
    },
    intro: {
      es: "Proyecto de fxgl con más de 3.700 estrellas en GitHub y aparecido en un vídeo de Linus Tech Tips con 2,4 M de visualizaciones. Soy su segundo contribuidor por commits: el mantenedor integró mis aportaciones en main con mi autoría.",
      en: "A project by fxgl with over 3,700 GitHub stars, featured in a Linus Tech Tips video with 2.4M views. I'm its second contributor by commits: the maintainer merged my work into main under my authorship.",
    },
    media: [
      { src: "img/steamac-library.jpg", alt: { es: "Biblioteca de SteamOS corriendo en un Mac con Apple Silicon", en: "SteamOS library running on an Apple Silicon Mac" } },
    ],
    flow: ["DXVK", "Venus", "virtio-gpu", "libkrun", "MoltenVK", "Metal"],
    points: [
      {
        title: { es: "Web del proyecto, desde cero", en: "Project site, from scratch" },
        text: {
          es: "Landing y estadísticas de juegos en HTML/CSS/JS sin build: hero en canvas que pinta la grabación del launcher como matriz de píxeles, ranking paginado de juegos compatibles, buscador con filtros, pestañas ARIA accesibles por teclado, datos de GitHub en directo y versión en español.",
          en: "Landing and game statistics in HTML/CSS/JS with no build step: a canvas hero that paints the launcher recording as a pixel matrix, a paged ranking of compatible games, search with filters, keyboard-accessible ARIA tabs, live GitHub data and a Spanish version.",
        },
      },
      {
        title: { es: "Documentación en tres idiomas", en: "Docs in three languages" },
        text: {
          es: "README de ~1.900 líneas a ~110 en inglés, ruso y chino, con un manual por temas y una guía CONTRIBUTING nueva; un script verificó que no se perdía ninguna línea.",
          en: "README from ~1,900 lines to ~110 in English, Russian and Chinese, with a topic manual and a new CONTRIBUTING guide; a script verified no line was lost.",
        },
      },
      {
        title: { es: "Launcher de macOS", en: "macOS launcher" },
        text: {
          es: "Asistente de instalación de SteamOS, pantalla de arranque animada y devolución a macOS de la RAM que libera la máquina virtual.",
          en: "SteamOS setup assistant, an animated boot screen, and returning to macOS the RAM the virtual machine frees.",
        },
      },
    ],
    stack: ["HTML", "CSS", "JavaScript", "Canvas", "Swift", "libkrun", "MoltenVK"],
    links: [
      { label: "GitHub", href: "https://github.com/fxgl/steamac" },
      { label: { es: "Web", en: "Website" }, href: "https://fxgl.github.io/steamac/" },
      { label: { es: "Mis commits", en: "My commits" }, href: "https://github.com/fxgl/steamac/commits?author=sergiosoftdev" },
    ],
  },
  {
    id: "numen",
    accent: "numen",
    wip: true,
    name: "Numen",
    icon: "img/numen-icon.png",
    role: { es: "Proyecto personal · en construcción", en: "Personal project · in progress" },
    tagline: {
      es: "Un simulador de dioses: miras cómo nacen, crecen y caen los reinos.",
      en: "A god simulator: watch kingdoms rise, grow and fall.",
    },
    intro: {
      es: "Mundo procedural simulado en Rust y compilado a WebAssembly. El render en TypeScript lee las posiciones directamente de la memoria WASM y se empaqueta como app de escritorio con Tauri.",
      en: "A procedural world simulated in Rust and compiled to WebAssembly. The TypeScript renderer reads positions straight from WASM memory, and it ships as a desktop app with Tauri.",
    },
    media: [{ src: "img/numen.jpg", alt: { es: "Mapa procedural de Numen con islas y reinos", en: "Numen's procedural map with islands and kingdoms" }, wide: true }],
    points: [
      {
        title: { es: "Simulación en Rust", en: "Simulation in Rust" },
        text: {
          es: "Terreno procedural y entidades en structure-of-arrays, compiladas a WebAssembly y probadas con cargo test.",
          en: "Procedural terrain and entities in structure-of-arrays, compiled to WebAssembly and covered by cargo test.",
        },
      },
      {
        title: { es: "Render sin copias", en: "Zero-copy rendering" },
        text: {
          es: "El Canvas en TypeScript lee las posiciones directamente de la memoria WASM, sin serializar.",
          en: "The TypeScript canvas reads positions straight from WASM memory, without serialising.",
        },
      },
      {
        title: { es: "Juego completo", en: "A complete game" },
        text: {
          es: "Velocidades de simulación, poderes divinos, logros, tutorial y partidas guardadas.",
          en: "Simulation speeds, divine powers, achievements, a tutorial and saved games.",
        },
      },
    ],
    stack: ["Rust", "WASM", "TypeScript", "Canvas", "Vite", "Tauri"],
    links: [{ label: "GitHub", href: "https://github.com/sergiosoftdev/numen" }],
  },
];

export const EXPERIENCE = [
  {
    period: { es: "2025 — hoy", en: "2025 — now" },
    role: { es: "Cofundador y CTO", en: "Co-Founder & CTO" },
    company: "Clinily",
    location: { es: "València", en: "València" },
    summary: {
      es: "Todo el producto como único ingeniero: backend multi-tenant, web en Angular, app iOS en SwiftUI, Verifactu, cifrado de datos de salud, CI/CD y agentes de IA que arreglan los bugs de producción (de más de 50 fallos por semana a 2).",
      en: "The whole product as its only engineer: multi-tenant backend, Angular web app, SwiftUI iOS app, Verifactu, health-data encryption, CI/CD and AI agents that fix production bugs (from over 50 failures a week to 2).",
    },
  },
  {
    period: { es: "2025 — hoy", en: "2025 — now" },
    role: { es: "Ingeniero de software", en: "Software Engineer" },
    company: "Fourvenues",
    location: { es: "València", en: "València" },
    summary: {
      es: "FV Loop, sistema multiagente que entrega más de 200 tickets al mes como Merge Requests (70 % sin cambios), arquitectura de la librería de componentes, Signals y RxJS, estándares del equipo y automatización de documentación, releases y diseño.",
      en: "FV Loop, a multi-agent system that ships over 200 tickets a month as Merge Requests (70% unchanged), component library architecture, Signals and RxJS, team standards and automated docs, releases and design handoff.",
    },
  },
  {
    period: { es: "2023 — 2025", en: "2023 — 2025" },
    role: { es: "Desarrollador web full-stack (freelance)", en: "Full-Stack Web Developer (Freelance)" },
    company: "Freelance",
    location: { es: "Albacete", en: "Albacete" },
    summary: {
      es: "Soluciones integrales para clientes, de la arquitectura al despliegue: datos escalables en MongoDB y SQL, SEO y tiempos de carga.",
      en: "End-to-end solutions for clients, from architecture to deployment: scalable MongoDB and SQL data, SEO and load times.",
    },
  },
];

export const EDUCATION = [
  {
    period: "2025",
    title: { es: "Técnico Superior en Desarrollo de Aplicaciones Web (DAW)", en: "Higher Technician in Web Application Development (DAW)" },
    where: "IES Leonardo Da Vinci · Albacete",
  },
  {
    period: "2025",
    title: { es: "CS50 Introduction to Computer Science", en: "CS50 Introduction to Computer Science" },
    where: "Harvard University",
  },
  {
    period: "2023",
    title: { es: "Técnico en Sistemas Microinformáticos y Redes (SMR)", en: "Technician in Microcomputer Systems and Networks (SMR)" },
    where: "IES Leonardo Da Vinci · Albacete",
  },
  {
    period: "C2",
    title: { es: "Inglés C2 Proficient", en: "English C2 Proficient" },
    where: "EFSET",
  },
];

export const SKILLS = [
  { group: { es: "IA y agentes", en: "AI & agents" }, items: ["Multi-agent systems", "MCP servers", "LLM evals", "Claude Code", "Cursor"] },
  { group: { es: "Front end", en: "Front end" }, items: ["Angular 18", "TypeScript", "RxJS & Signals", "Tailwind", "SASS", "SwiftUI"] },
  { group: { es: "Backend y entrega", en: "Backend & delivery" }, items: ["Node.js", "NestJS", "MongoDB", "SQL", "GitLab CI", "Vercel"] },
  { group: { es: "Sistemas y GPU", en: "Systems & GPU" }, items: ["Rust", "WebAssembly", "WebGPU (wgpu)", "Tauri"] },
];

export const EARLIER = [
  {
    year: "2023",
    name: "Global Data",
    text: { es: "Gráficas de indicadores mundiales.", en: "Charts of world indicators." },
    stack: "Python · Flask · SQLite",
    image: "img/globaldata.jpg",
    links: [
      { label: "demo", href: "https://globaldata.onrender.com/" },
      { label: "code", href: "https://github.com/sergiosoftdev/GlobalData" },
    ],
  },
  {
    year: "2023",
    name: "Spostats",
    text: { es: "Tus datos de escucha en estadísticas.", en: "Your listening data as statistics." },
    stack: "Python · Flask · JavaScript",
    image: "img/spostats.jpg",
    links: [
      { label: "demo", href: "https://spotistats-0tla.onrender.com/" },
      { label: "code", href: "https://github.com/sergiosoftdev/spotistats" },
    ],
  },
  {
    year: "2023",
    name: "Neron CSS",
    text: { es: "Framework CSS minimalista.", en: "Minimalist CSS framework." },
    stack: "HTML · CSS · JavaScript",
    image: "img/neron.jpg",
    links: [
      { label: "demo", href: "https://sergiosoftdev.github.io/NCSS/" },
      { label: "code", href: "https://github.com/sergiosoftdev/NCSS" },
    ],
  },
];
