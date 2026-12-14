import { PROFILE, NOW, PRO, PERSONAL, EXPERIENCE, EDUCATION, SKILLS, EARLIER } from "./data.js";
import { UI } from "./i18n.js";
import { mountContours } from "./contours.js";
import { mountFluidGlow } from "./fluid-glow.js";

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (sel, root = document) => root.querySelector(sel);
const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// Mismos colores que --accent en styles.css, en RGB para el canvas
const ACCENTS = {
  base: [242, 239, 232],
  clinily: [52, 211, 133],
  motionily: [255, 94, 98],
  steamac: [76, 170, 255],
  fourvenues: [167, 139, 250],
  numen: [245, 184, 61],
};

// ---------- Idioma ----------

const LANGS = ["es", "en"];
function currentLang() {
  const fromUrl = new URLSearchParams(location.search).get("lang");
  let saved = null;
  try {
    saved = localStorage.getItem("lang");
  } catch (e) {
    // localStorage bloqueado: seguimos sin preferencia guardada
  }
  const candidate = fromUrl || saved || (navigator.language || "es").slice(0, 2);
  return LANGS.includes(candidate) ? candidate : "en";
}
const lang = currentLang();
const other = lang === "es" ? "en" : "es";
const t = (key) => UI[lang][key];
// Textos bilingües de data.js: { es, en } → texto del idioma activo
const pick = (v) => (v && typeof v === "object" ? v[lang] : v);

function setLang(next) {
  try {
    localStorage.setItem("lang", next);
  } catch (e) {
    // sin almacenamiento, el cambio dura solo en esta visita
  }
  // Recargar: ScrollTrigger queda ligado a los nodos, así que no re-renderizamos en caliente
  const url = new URL(location.href);
  url.searchParams.set("lang", next);
  location.href = url.toString();
}

document.documentElement.lang = lang;
document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
document.querySelectorAll("[data-i18n-label]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nLabel)));
const langBtn = $("#lang-toggle");
langBtn.textContent = t("lang_switch");
langBtn.addEventListener("click", () => setLang(other));

// ---------- Render ----------

const pad = (n) => String(n).padStart(2, "0");
const linkHtml = (l, cls = "pill") =>
  `<a class="${cls}" href="${l.href}" target="_blank" rel="noopener noreferrer">${esc(pick(l.label))} <span aria-hidden="true">↗</span></a>`;
const chips = (items) => `<ul class="chips">${items.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>`;

function renderHero() {
  $("#lead").textContent = pick(PROFILE.lead);
  $("#now").innerHTML = NOW.map(
    (n, i) => `
      <li>
        <a href="#${n.target}" data-hover-accent="${n.accent}">
          <span class="mono now-num">${pad(i + 1)}</span>
          <span class="now-name">${esc(n.name)}</span>
          <span class="now-what">${esc(pick(n.what))}</span>
          <span class="now-arrow" aria-hidden="true">→</span>
        </a>
      </li>`
  ).join("");
}

const flowHtml = (p) =>
  p.flow
    ? `<div class="flow" data-reveal>
        <p class="kicker mono">${t("pipeline")}</p>
        <ol>${(Array.isArray(p.flow) ? p.flow : pick(p.flow)).map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
      </div>`
    : "";
const pointsHtml = (p, cls = "points") =>
  p.points.length
    ? `<ul class="${cls}">${p.points
        .map((pt) => `<li data-reveal><h4>${esc(pick(pt.title))}</h4><p>${esc(pick(pt.text))}</p></li>`)
        .join("")}</ul>`
    : "";
const shotHtml = (m) =>
  `<figure class="shot${m.wide ? " wide" : ""}" data-reveal>
        <img src="${m.src}" alt="${esc(pick(m.alt))}" loading="lazy" decoding="async" />
      </figure>`;

// Trabajo profesional: casos grandes
function renderPro() {
  $("#pro").innerHTML = PRO.map((p, i) => {
    const media = p.media.length
      ? `<div class="case-media wrap media-${p.media.length}">${p.media.map(shotHtml).join("")}</div>`
      : "";
    const highlights = p.highlights
      ? `<dl class="stats" data-reveal>${p.highlights
          .map((h) => `<div><dt>${esc(h.value)}</dt><dd>${esc(pick(h.label))}</dd></div>`)
          .join("")}</dl>`
      : "";
    const title = p.logo
      ? `<h3 class="case-name case-logo"><img src="${p.logo}" alt="${esc(p.name)}"${p.logoInvert ? ' class="invert"' : ""} /></h3>`
      : `<h3 class="case-name">${esc(p.name)}</h3>`;
    return `
      <article class="case" id="${p.id}" data-accent="${p.accent}">
        <header class="case-head wrap" data-reveal>
          <p class="case-meta mono"><span>${pad(i + 1)}</span>${esc(pick(p.role))}</p>
          ${title}
          <p class="case-tagline">${esc(pick(p.tagline))}</p>
          ${p.award ? `<p class="award"><strong>${esc(p.award.value)}</strong><span>${esc(pick(p.award.label))}</span></p>` : ""}
        </header>
        ${media}
        <div class="case-body wrap">
          <div class="case-intro-col">
            <p class="case-intro" data-reveal>${esc(pick(p.intro))}</p>
            ${highlights}
            ${flowHtml(p)}
            <div data-reveal>${chips(p.stack)}</div>
            <div class="case-links" data-reveal>${p.links.map((l) => linkHtml(l)).join("")}</div>
          </div>
          ${pointsHtml(p)}
        </div>
      </article>`;
  }).join("");
}

// Proyectos personales: tarjetas compactas con una captura
function renderPersonal() {
  $("#personal").innerHTML = PERSONAL.map(
    (p) => `
      <article class="card" id="${p.id}" data-accent="${p.accent}">
        <figure class="card-media shot" data-reveal>
          <img src="${p.media[0].src}" alt="${esc(pick(p.media[0].alt))}" loading="lazy" decoding="async" />
        </figure>
        <div class="card-body">
          <p class="case-meta mono" data-reveal><span>●</span>${esc(pick(p.role))}</p>
          <h3 class="card-name" data-reveal>${p.icon ? `<img class="card-icon" src="${p.icon}" alt="" width="56" height="56" />` : ""}${esc(p.name)}${p.wip ? ` <span class="badge mono">${t("wip")}</span>` : ""}</h3>
          <p class="card-tagline" data-reveal>${esc(pick(p.tagline))}</p>
          <p class="card-intro" data-reveal>${esc(pick(p.intro))}</p>
          ${pointsHtml(p, "points compact")}
          <div data-reveal>${chips(p.stack)}</div>
          <div class="case-links" data-reveal>${p.links.map((l) => linkHtml(l)).join("")}</div>
        </div>
      </article>`
  ).join("");
}

function renderCareer() {
  $("#timeline").innerHTML = EXPERIENCE.map(
    (e) => `
      <li data-reveal>
        <p class="mono period">${esc(pick(e.period))}</p>
        <div>
          <h3>${esc(pick(e.role))} <span class="at">· ${esc(e.company)}</span></h3>
          <p>${esc(pick(e.summary))}</p>
        </div>
      </li>`
  ).join("");
  $("#education").innerHTML = EDUCATION.map(
    (e) => `
      <li data-reveal>
        <span class="mono period">${esc(e.period)}</span>
        <span><strong>${esc(pick(e.title))}</strong><em>${esc(e.where)}</em></span>
      </li>`
  ).join("");
  $("#skills").innerHTML = SKILLS.map(
    (g) => `<div class="skill-group" data-reveal><p class="mono">${esc(pick(g.group))}</p>${chips(g.items)}</div>`
  ).join("");
  $("#earlier").innerHTML = EARLIER.map(
    (p) => `
      <li data-reveal>
        <img src="${p.image}" alt="" loading="lazy" decoding="async" />
        <div>
          <p class="mono period">${p.year} · ${esc(p.stack)}</p>
          <h3>${esc(p.name)}</h3>
          <p>${esc(pick(p.text))}</p>
          <p class="earlier-links">${p.links.map((l) => linkHtml(l, "text-link")).join("")}</p>
        </div>
      </li>`
  ).join("");
}

function renderContact() {
  $("#email-label").textContent = PROFILE.email;
  $("#contact-links").innerHTML = PROFILE.links.map((l) => linkHtml(l, "pill")).join("");
  const phone = $("#phone-link");
  phone.textContent = PROFILE.phone.display;
  phone.href = `tel:${PROFILE.phone.tel}`;
  $("#year").textContent = new Date().getFullYear();

  const btn = $("#copy-email");
  const label = $("#email-label");
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      label.textContent = t("copied");
      setTimeout(() => (label.textContent = PROFILE.email), 1600);
    } catch (e) {
      location.href = `mailto:${PROFILE.email}`;
    }
  });
}

renderHero();
renderPro();
renderPersonal();
renderCareer();
renderContact();

// ---------- Color por sección ----------

const contours = mountContours($("#contours"), { reduceMotion });
// Olas de Clinily: capa fija abajo que sube al entrar en su caso y se queda como banda
const glowLayer = document.createElement("div");
glowLayer.className = "glow-fixed";
document.body.prepend(glowLayer);
mountFluidGlow(glowLayer, { color: "#22c55e", intensity: 0.9, triggers: [$("#clinily")] });
let activeAccent = "base";
function setAccent(name) {
  activeAccent = name;
  document.documentElement.dataset.accent = name;
  contours.setColor(ACCENTS[name] || ACCENTS.base);
}

// Pasar por el índice del hero adelanta el color del proyecto
document.querySelectorAll("[data-hover-accent]").forEach((a) => {
  const enter = () => contours.setColor(ACCENTS[a.dataset.hoverAccent]);
  const leave = () => contours.setColor(ACCENTS[activeAccent]);
  a.addEventListener("pointerenter", enter);
  a.addEventListener("pointerleave", leave);
  a.addEventListener("focus", enter);
  a.addEventListener("blur", leave);
});

// La sección que cruza la mitad de la pantalla manda el color
const accentSections = [$("#top"), ...document.querySelectorAll("[data-accent]:not(html)")];
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) setAccent(e.target.dataset.accent || "base");
    });
  },
  { rootMargin: "-50% 0px -50% 0px" }
);
accentSections.forEach((s) => io.observe(s));

// ---------- Nav ----------

const nav = $("#nav");
const onScroll = () => nav.classList.toggle("scrolled", scrollY > 8);
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ---------- Animación ----------

if (window.gsap && window.ScrollTrigger && !reduceMotion) {
  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add("anim");

  gsap.from(".hero-title .line", { yPercent: 110, duration: 1.1, ease: "expo.out", stagger: 0.08 });
  gsap.from([".hero .kicker", ".hero-lead", ".now"], { opacity: 0, y: 18, duration: 0.9, ease: "power3.out", stagger: 0.1, delay: 0.25 });

  ScrollTrigger.batch("[data-reveal]", {
    start: "top 88%",
    once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.07 }),
  });

  // Las capturas entran con un leve zoom hacia atrás
  document.querySelectorAll(".shot img").forEach((img) => {
    gsap.fromTo(img, { scale: 1.08 }, { scale: 1, ease: "none", scrollTrigger: { trigger: img, start: "top bottom", end: "bottom 40%", scrub: true } });
  });

  addEventListener("load", () => ScrollTrigger.refresh());
}
