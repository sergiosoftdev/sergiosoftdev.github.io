// Contenido del portfolio. Edita este archivo; la web se pinta sola a partir de aquí.

export const PROFILE = {
  name: "Sergio García López",
  role: "Web Software Engineer",
  tagline: "Innovative Web Development, UI/UX",
  intro:
    "Construyo productos web con foco en interfaces cuidadas, rendimiento y animación con intención.",
  links: [
    { label: "GitHub", href: "https://github.com/sergiosoftdev" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/sergiosoftdev/" },
  ],
};

// Rellenar desde el CV (2026). Si está vacío, la sección no se muestra.
export const EXPERIENCE = [
  // { period: "2024 — 2026", role: "Web Software Engineer", company: "Empresa", summary: "Qué hiciste y con qué impacto.", stack: ["Angular", "Node.js"] },
];

export const PROJECTS = [
  {
    title: "Global Data",
    description:
      "Herramienta de análisis de datos que genera gráficas con indicadores mundiales.",
    stack: ["Python", "Flask", "Jinja2", "SQLite", "JavaScript"],
    image: "src/globaldata.png",
    accent: "#7b39ff",
    links: [
      { label: "Demo", href: "https://globaldata.onrender.com/" },
      { label: "Código", href: "https://github.com/sergiosoftdev/GlobalData" },
    ],
  },
  {
    title: "Spostats",
    description: "Aplicación web que convierte datos de escucha en gráficas y estadísticas.",
    stack: ["Python", "Flask", "Jinja2", "JavaScript"],
    image: "src/spostats.png",
    accent: "#1DB954",
    links: [
      { label: "Demo", href: "https://spotistats-0tla.onrender.com/" },
      { label: "Código", href: "https://github.com/sergiosoftdev/spotistats" },
    ],
  },
  {
    title: "Neron CSS (NCSS)",
    description: "Framework CSS minimalista, simple y eficiente.",
    stack: ["HTML", "CSS", "JavaScript"],
    image: "src/neron.png",
    accent: "#0080ff",
    links: [
      { label: "Demo", href: "https://sergiosoftdev.github.io/NCSS/" },
      { label: "Código", href: "https://github.com/sergiosoftdev/NCSS" },
    ],
  },
];
