// Contenido del portfolio. Fuente: career-ops/cv.md
// Los textos son { es, en }. Las secciones vacías se ocultan solas.

export const PROFILE = {
  name: "Sergio García López",
  role: { es: "Software Engineer", en: "Software Engineer" },
  lead: {
    es: "Diseño y construyo productos web de principio a fin: interfaces cuidadas, backends sólidos y automatización con IA.",
    en: "I design and build web products end to end: careful interfaces, solid backends and AI-powered automation.",
  },
  location: { es: "València, España", en: "València, Spain" },
  email: "sergiogarlo12@gmail.com",
  phone: { display: "+34 611 047 378", tel: "+34611047378" },
  links: [
    { label: "GitHub", href: "https://github.com/sergiosoftdev" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/sergiosoftdev/" },
  ],
};

export const EXPERIENCE = [
  {
    period: { es: "2025 — Presente", en: "2025 — Present" },
    role: { es: "Co-Founder & CTO", en: "Co-Founder & CTO" },
    company: "Clinily",
    location: { es: "València", en: "València" },
    summary: {
      es: "Plataforma SaaS de gestión para clínicas y negocios sanitarios. Diseñé y construí el producto completo como ingeniero principal.",
      en: "SaaS platform for managing clinics and healthcare businesses. I designed and built the whole product as lead engineer.",
    },
    points: [
      {
        es: "Backend multi-tenant (NestJS / MongoDB) con control de acceso por rol y por clínica.",
        en: "Multi-tenant backend (NestJS / MongoDB) with role-based access control per clinic.",
      },
      {
        es: "App web para personal de clínica en Angular y app nativa para iOS en SwiftUI.",
        en: "Angular web app for clinic staff and a native iOS app in SwiftUI.",
      },
      {
        es: "Facturación electrónica conforme a Verifactu / AEAT, con registros encadenados por hash y reintentos automáticos.",
        en: "Electronic invoicing compliant with Verifactu / AEAT, with hash-chained records and automatic retries.",
      },
      {
        es: "Cifrado en reposo de datos personales y de salud (KMS, blind indexes buscables) y registro de auditoría de acciones sensibles.",
        en: "Encryption at rest for personal and health data (KMS, searchable blind indexes) and an audit log for sensitive actions.",
      },
      {
        es: "Pagos online con Square y eventos en tiempo real (Server-Sent Events) para actualizar citas al instante.",
        en: "Online payments with Square and real-time events (Server-Sent Events) to update appointments instantly.",
      },
      {
        es: "Responsable del pipeline CI/CD (GitLab) y del despliegue en producción (Vercel).",
        en: "Owner of the CI/CD pipeline (GitLab) and production deployment (Vercel).",
      },
    ],
    stack: ["NestJS", "MongoDB", "Angular", "SwiftUI", "Square", "GitLab CI", "Vercel"],
  },
  {
    period: { es: "2025 — Presente", en: "2025 — Present" },
    role: { es: "Front End Engineer", en: "Front End Engineer" },
    company: "Fourvenues",
    location: { es: "València", en: "València" },
    summary: {
      es: "Empresa reconocida como la tercera empresa tecnológica de más rápido crecimiento en España según Deloitte Technology Fast 50.",
      en: "Ranked #3 fastest-growing tech company in Spain by Deloitte Technology Fast 50.",
    },
    points: [
      {
        es: "Arquitecto de la librería de componentes corporativa, con Secondary Entry Points para modularidad y consistencia entre productos.",
        en: "Architect of the corporate component library, using Secondary Entry Points for modularity and consistency across products.",
      },
      {
        es: "Optimicé el rendimiento de la plataforma con patrones reactivos basados en Angular Signals y RxJS.",
        en: "Improved platform performance with reactive patterns based on Angular Signals and RxJS.",
      },
      {
        es: "Definí estándares técnicos globales para formularios complejos y design tokens, reduciendo deuda técnica.",
        en: "Defined global technical standards for complex forms and design tokens, reducing technical debt.",
      },
      {
        es: "Automaticé cerca del 90 % de la documentación y los flujos de demo con agentes de IA (Claude Code y Cursor).",
        en: "Automated about 90% of documentation and demo workflows with AI agents (Claude Code and Cursor).",
      },
      {
        es: "Simplifiqué los pipelines de CI/CD con GitLab y Semantic Release, con notificaciones en Slack y changelogs automáticos.",
        en: "Streamlined CI/CD pipelines with GitLab and Semantic Release, with Slack notifications and automatic changelogs.",
      },
      {
        es: "Optimicé el traspaso de diseño a desarrollo con Claude Code y servidores Figma MCP.",
        en: "Improved the design-to-development handoff with Claude Code and Figma MCP servers.",
      },
    ],
    stack: ["Angular", "TypeScript", "RxJS", "Signals", "Figma MCP", "Claude Code"],
  },
  {
    period: { es: "2023 — 2025", en: "2023 — 2025" },
    role: { es: "Full-Stack Web Developer (Freelance)", en: "Full-Stack Web Developer (Freelance)" },
    company: "Freelance",
    location: { es: "Albacete", en: "Albacete" },
    summary: {
      es: "Soluciones de principio a fin para clientes externos, desde el diseño de la arquitectura hasta el despliegue.",
      en: "End-to-end solutions for external clients, from architecture design to deployment.",
    },
    points: [
      {
        es: "Gestión completa del ciclo de vida del software (SDLC) en cada proyecto.",
        en: "Full software development lifecycle (SDLC) management on every project.",
      },
      {
        es: "Arquitecturas de datos escalables con MongoDB y SQL, con optimización de SEO y velocidad de carga.",
        en: "Scalable data architectures with MongoDB and SQL, with SEO and load-speed optimization.",
      },
    ],
    stack: ["MongoDB", "SQL", "Node.js"],
  },
];

export const EDUCATION = [
  {
    period: { es: "2025", en: "2025" },
    title: {
      es: "Técnico Superior en Desarrollo de Aplicaciones Web (DAW)",
      en: "Higher Technician in Web Application Development (DAW)",
    },
    school: "IES Leonardo Da Vinci",
    location: { es: "Albacete", en: "Albacete" },
  },
  {
    period: { es: "2023", en: "2023" },
    title: {
      es: "Técnico en Sistemas Microinformáticos y Redes (SMR)",
      en: "Technician in Microcomputer Systems and Networks (SMR)",
    },
    school: "IES Leonardo Da Vinci",
    location: { es: "Albacete", en: "Albacete" },
  },
];

export const CERTIFICATIONS = [
  {
    year: "2025",
    title: { es: "CS50 Introduction to Computer Science", en: "CS50 Introduction to Computer Science" },
    issuer: "Harvard University",
  },
  {
    year: "",
    title: { es: "Inglés C2 Proficient (EFSET)", en: "English C2 Proficient (EFSET)" },
    issuer: "EFSET",
  },
];

export const LANGUAGES = [
  { name: { es: "Español", en: "Spanish" }, level: { es: "Nativo", en: "Native" } },
  { name: { es: "Inglés", en: "English" }, level: { es: "C2 · Proficient", en: "C2 · Proficient" } },
];

export const SKILLS = [
  "Angular 18",
  "TypeScript",
  "RxJS & Signals",
  "Node.js",
  "NestJS",
  "MongoDB",
  "SQL",
  "SwiftUI",
  "Tailwind CSS",
  "SASS",
  "CI/CD · GitLab",
  "Claude Code",
  "Cursor",
  "Git",
];

// image: null → tarjeta solo con texto. links: [] → sin botones.
export const PROJECTS = [
  {
    title: "Clinily",
    description: {
      es: "Plataforma SaaS de gestión para clínicas y negocios sanitarios: multi-tenant, facturación Verifactu, cifrado de datos de salud y citas en tiempo real.",
      en: "SaaS platform for managing clinics and healthcare businesses: multi-tenant, Verifactu invoicing, health-data encryption and real-time appointments.",
    },
    stack: ["NestJS", "MongoDB", "Angular", "SwiftUI", "Square"],
    image: "src/clinily.png",
    links: [{ label: "web", href: "https://www.clinily.es" }],
  },
  {
    title: "Global Data",
    description: {
      es: "Herramienta de análisis de datos que genera gráficas con indicadores mundiales.",
      en: "Data analysis tool that generates charts of world indicators.",
    },
    stack: ["Python", "Flask", "SQLite", "JavaScript"],
    image: "src/globaldata.png",
    links: [
      { label: "demo", href: "https://globaldata.onrender.com/" },
      { label: "code", href: "https://github.com/sergiosoftdev/GlobalData" },
    ],
  },
  {
    title: "Spostats",
    description: {
      es: "Aplicación web que convierte datos de escucha en gráficas y estadísticas.",
      en: "Web app that turns listening data into charts and statistics.",
    },
    stack: ["Python", "Flask", "JavaScript"],
    image: "src/spostats.png",
    links: [
      { label: "demo", href: "https://spotistats-0tla.onrender.com/" },
      { label: "code", href: "https://github.com/sergiosoftdev/spotistats" },
    ],
  },
  {
    title: "Neron CSS",
    description: {
      es: "Framework CSS minimalista, simple y eficiente.",
      en: "Minimalist, simple and efficient CSS framework.",
    },
    stack: ["HTML", "CSS", "JavaScript"],
    image: "src/neron.png",
    links: [
      { label: "demo", href: "https://sergiosoftdev.github.io/NCSS/" },
      { label: "code", href: "https://github.com/sergiosoftdev/NCSS" },
    ],
  },
];

// Caso de estudio. El estado del producto se añade solo cuando sea una afirmación verificada.
export const CASE_STUDY = {
  title: { es: "Clinily.", en: "Clinily." },
  kicker: { es: "Caso de estudio", en: "Case study" },
  intro: {
    es: "Plataforma SaaS para la gestión de clínicas y negocios sanitarios. La diseñé y construí como ingeniero principal, desde el backend hasta las apps.",
    en: "SaaS platform for managing clinics and healthcare businesses. I designed and built it as lead engineer, from the backend to the apps.",
  },
  challenges: [
    {
      title: { es: "Multi-tenant con control de acceso", en: "Multi-tenant with access control" },
      text: {
        es: "Aislamiento por clínica y permisos por rol en un único backend.",
        en: "Isolation per clinic and role-based permissions in a single backend.",
      },
    },
    {
      title: { es: "Facturación Verifactu", en: "Verifactu invoicing" },
      text: {
        es: "Registros de factura encadenados por hash, conformes a Verifactu / AEAT, con reintentos automáticos.",
        en: "Invoice records chained by hash, compliant with Verifactu / AEAT, with automatic retries.",
      },
    },
    {
      title: { es: "Datos de salud protegidos", en: "Protected health data" },
      text: {
        es: "Cifrado en reposo con KMS, blind indexes para buscar sin exponer datos y auditoría de acciones sensibles.",
        en: "Encryption at rest with KMS, blind indexes to search without exposing data, and an audit log for sensitive actions.",
      },
    },
    {
      title: { es: "Tiempo real", en: "Real time" },
      text: {
        es: "Citas actualizadas al instante con Server-Sent Events.",
        en: "Appointments updated instantly with Server-Sent Events.",
      },
    },
    {
      title: { es: "Videollamadas", en: "Video calls" },
      text: {
        es: "Consultas online con Daily en modelo BYOK: la clínica conecta su propia cuenta y no se graban consultas.",
        en: "Online consultations with Daily in a BYOK model: the clinic connects its own account and consultations are not recorded.",
      },
    },
    {
      title: { es: "Cuatro plataformas", en: "Four platforms" },
      text: {
        es: "Web para personal en Angular, app iOS en SwiftUI, app Android con Capacitor y app para pacientes.",
        en: "Staff web app in Angular, iOS app in SwiftUI, Android app with Capacitor and a patient app.",
      },
    },
  ],
  stack: ["NestJS", "MongoDB", "Angular", "SwiftUI", "Capacitor", "Daily", "Square", "KMS", "GitLab CI", "Vercel"],
  links: [{ label: "web", href: "https://www.clinily.es" }],
};
