import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { PROFILE, EXPERIENCE, EDUCATION, CERTIFICATIONS, LANGUAGES, SKILLS, PROJECTS, CASE_STUDY } from "./data.js";
import { UI } from "./i18n.js";
import { mountFluidGlow } from "./fluid-glow.js";

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const isDesktop = matchMedia("(min-width: 861px)").matches;
const $ = (sel, root = document) => root.querySelector(sel);
const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

gsap.registerPlugin(ScrollTrigger);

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
  // Recargar: GSAP y ScrollTrigger quedan ligados a los nodos, así que no re-renderizamos en caliente
  const url = new URL(location.href);
  url.searchParams.set("lang", next);
  location.href = url.toString();
}

document.documentElement.lang = lang;

// ---------- Textos estáticos ----------

document.querySelectorAll("[data-i18n]").forEach((el) => {
  el.textContent = t(el.dataset.i18n);
});
document.querySelectorAll("[data-i18n-label]").forEach((el) => {
  el.setAttribute("aria-label", t(el.dataset.i18nLabel));
});

const langBtn = $("#lang-toggle");
langBtn.textContent = t("lang_switch");
langBtn.addEventListener("click", () => setLang(other));

// ---------- Render desde data.js ----------

function renderProfile() {
  $("#lead").textContent = pick(PROFILE.lead);
  $("#caption-role").textContent = `${pick(PROFILE.role)} · ${pick(PROFILE.location)}`;
  $("#year").textContent = new Date().getFullYear();
  $("#contact-links").innerHTML = PROFILE.links
    .map((l) => `<a class="pill ghost" href="${l.href}" target="_blank" rel="noopener noreferrer">${esc(l.label)}</a>`)
    .join("");
  $("#email-label").textContent = PROFILE.email;
  const phone = $("#phone-link");
  phone.textContent = PROFILE.phone.display;
  phone.href = `tel:${PROFILE.phone.tel}`;
}

// Copia el email y confirma con un cambio de texto
function setupCopyEmail() {
  const btn = $("#copy-email");
  const label = $("#email-label");
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch (e) {
      location.href = `mailto:${PROFILE.email}`;
      return;
    }
    label.textContent = t("copied");
    gsap.fromTo(btn, { scale: 0.96 }, { scale: 1, duration: 0.5, ease: "elastic.out(1, 0.5)" });
    setTimeout(() => (label.textContent = PROFILE.email), 1800);
  });
}

// Divide el título en letras para animarlas por separado
function splitChars(el) {
  el.innerHTML = [...el.textContent].map((c) => `<span class="char">${c === " " ? "&nbsp;" : esc(c)}</span>`).join("");
  return el.querySelectorAll(".char");
}

function setupContactMotion() {
  const title = $("#contact-title");
  const chars = splitChars(title);

  // Título que sube letra a letra al entrar
  gsap.from(chars, {
    yPercent: 110,
    rotate: 6,
    opacity: 0,
    duration: 1,
    ease: "power4.out",
    stagger: 0.035,
    scrollTrigger: { trigger: title, start: "top 85%" },
  });

  // Al pasar el ratón, la frase ondula
  title.addEventListener("pointerenter", () => {
    gsap.fromTo(
      chars,
      { yPercent: 0 },
      { yPercent: -18, duration: 0.3, ease: "power2.out", stagger: 0.03, yoyo: true, repeat: 1 }
    );
  });

  // Botones magnéticos: siguen al cursor y vuelven con un rebote
  document.querySelectorAll("#contacto .pill").forEach((el) => {
    const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - (r.left + r.width / 2)) * 0.25);
      y((e.clientY - (r.top + r.height / 2)) * 0.25);
    });
    el.addEventListener("pointerleave", () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.4)" });
    });
  });

  gsap.from(".contact-sub, .contact-actions, .contact-phone", {
    opacity: 0,
    y: 24,
    duration: 0.9,
    stagger: 0.12,
    ease: "power3.out",
    scrollTrigger: { trigger: "#contacto", start: "top 70%" },
  });
}

function renderExperience() {
  $("#timeline").innerHTML = EXPERIENCE.map(
    (e) => `
    <li class="job">
      <p class="job-period">${esc(pick(e.period))}</p>
      <h3>${esc(pick(e.role))}</h3>
      <p class="job-company">${esc(e.company)}${e.location ? ` · ${esc(pick(e.location))}` : ""}</p>
      <p class="job-summary">${esc(pick(e.summary))}</p>
      <ul class="job-points">${e.points.map((p) => `<li>${esc(pick(p))}</li>`).join("")}</ul>
      <div class="chips">${e.stack.map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</div>
    </li>`
  ).join("");
}

function renderEducation() {
  $("#education").innerHTML = EDUCATION.map(
    (e) => `
    <li>
      <span class="when">${esc(pick(e.period))}</span>
      <div><p class="what">${esc(pick(e.title))}</p><p class="where">${esc(e.school)} · ${esc(pick(e.location))}</p></div>
    </li>`
  ).join("");

  $("#certs").innerHTML = CERTIFICATIONS.map(
    (c) => `
    <li>
      <span class="when">${esc(c.year)}</span>
      <div><p class="what">${esc(pick(c.title))}</p><p class="where">${esc(c.issuer)}</p></div>
    </li>`
  ).join("");
  if (!CERTIFICATIONS.length) $("#certs").closest(".cert-block").hidden = true;

  $("#languages").innerHTML = LANGUAGES.map(
    (l) => `<li><span class="when">${esc(pick(l.level))}</span><div><p class="what">${esc(pick(l.name))}</p></div></li>`
  ).join("");

  $("#skills").innerHTML = SKILLS.map((s) => `<span class="chip">${esc(s)}</span>`).join("");
}

function renderProjects() {
  $("#project-track").innerHTML = PROJECTS.map(
    (p) => `
    <article class="project">
      ${
        p.image
          ? `<div class="project-media"><img src="${p.image}" alt="${esc(p.title)}" loading="lazy" /></div>`
          : `<div class="project-media project-media--text"><span>${esc(p.title)}</span></div>`
      }
      <div class="project-body">
        <h3>${esc(p.title)}</h3>
        <p>${esc(pick(p.description))}</p>
        <div class="chips">${p.stack.map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</div>
        ${
          p.links.length
            ? `<div class="project-links">${p.links.map((l) => `<a href="${l.href}" target="_blank" rel="noopener noreferrer">${esc(t(`link_${l.label}`))} ↗</a>`).join("")}</div>`
            : ""
        }
      </div>
    </article>`
  ).join("");
}

function renderCaseStudy() {
  const c = CASE_STUDY;
  $("#case-kicker").textContent = pick(c.kicker);
  $("#case-title").innerHTML = `<img class="case-logo" src="src/clinily-logo.png" alt="${esc(pick(c.title))}" />`;
  $("#case-intro").textContent = pick(c.intro);
  $("#case-grid").innerHTML = c.challenges
    .map(
      (ch) => `
    <li class="case-item">
      <h3>${esc(pick(ch.title))}</h3>
      <p>${esc(pick(ch.text))}</p>
    </li>`
    )
    .join("");
  $("#case-stack").innerHTML = c.stack.map((s) => `<span class="chip">${esc(s)}</span>`).join("");
  $("#case-links").innerHTML = c.links
    .map((l) => `<a class="pill ghost" href="${l.href}" target="_blank" rel="noopener noreferrer">${esc(t(`link_${l.label}`))} ↗</a>`)
    .join("");
}

// Divide texto en palabras para animarlas
function splitWords(el) {
  const words = el.textContent.trim().split(/\s+/);
  el.innerHTML = words.map((w) => `<span class="word"><span>${esc(w)}</span></span>`).join(" ");
  return el.querySelectorAll(".word > span");
}

renderProfile();
renderExperience();
renderEducation();
renderProjects();
renderCaseStudy();
setupCopyEmail();
// Capa fija en el borde inferior: solo se activa dentro de la sección de Clinily
const glowLayer = document.createElement("div");
glowLayer.className = "glow-fixed";
document.body.prepend(glowLayer);
mountFluidGlow(glowLayer, { color: "#22c55e", intensity: 1, triggers: [$("#clinily")] });
// Las secciones con fijación cambian de altura al cargar imágenes: recalcular posiciones
addEventListener("load", () => ScrollTrigger.refresh());

// ---------- Three.js: esfera de metal líquido ----------

const canvas = $("#hero-canvas");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
camera.position.set(0, 0, 7.5);

// Esfera de metal líquido: sus vértices ondulan en cada frame
const blobGeo = new THREE.SphereGeometry(1.5, 96, 96);
const blobBase = Float32Array.from(blobGeo.attributes.position.array);
const blob = new THREE.Mesh(
  blobGeo,
  new THREE.MeshPhysicalMaterial({
    color: 0xe8e8ee,
    metalness: 1,
    roughness: 0.15,
    clearcoat: 1,
    clearcoatRoughness: 0.06,
  })
);
const group = new THREE.Group();
group.add(blob);
scene.add(group);

function ripple(time, amp) {
  const pos = blobGeo.attributes.position.array;
  for (let i = 0; i < pos.length; i += 3) {
    const x = blobBase[i];
    const y = blobBase[i + 1];
    const z = blobBase[i + 2];
    const n =
      Math.sin(x * 1.6 + time * 1.1) * Math.cos(y * 1.3 - time * 0.9) +
      0.5 * Math.sin(z * 2.2 + time * 1.4 + x);
    const k = 1 + n * amp;
    pos[i] = x * k;
    pos[i + 1] = y * k;
    pos[i + 2] = z * k;
  }
  blobGeo.attributes.position.needsUpdate = true;
  blobGeo.computeVertexNormals();
}

const pointer = { x: 0, y: 0 };
const scroll = { p: 0 };
addEventListener("pointermove", (e) => {
  pointer.x = (e.clientX / innerWidth) * 2 - 1;
  pointer.y = (e.clientY / innerHeight) * 2 - 1;
});

function resize() {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
addEventListener("resize", resize);
resize();

const clock = new THREE.Clock();
let heroVisible = true;
new IntersectionObserver(([e]) => (heroVisible = e.isIntersecting)).observe(canvas);

function render() {
  const time = clock.getElapsedTime();
  const energy = Math.min(1, Math.hypot(pointer.x, pointer.y));
  ripple(time, 0.06 + energy * 0.08);
  group.scale.setScalar(1 - scroll.p * 0.45);
  group.position.y = -scroll.p * 0.8;
  group.rotation.y = time * 0.12 + pointer.x * 0.35 + scroll.p * Math.PI;
  group.rotation.x = pointer.y * 0.2;
  renderer.render(scene, camera);
}

function loop() {
  if (heroVisible) render();
  requestAnimationFrame(loop);
}

if (reduceMotion) render();
else loop();

// ---------- GSAP ----------

if (!reduceMotion) {
  // Entrada del hero, palabra a palabra
  const heroWords = [...document.querySelectorAll(".hero [data-split]")].flatMap((el) => [...splitWords(el)]);
  gsap
    .timeline({ defaults: { ease: "power4.out" } })
    .from(heroWords, { yPercent: 110, duration: 1.2, stagger: 0.04 })
    .from(".scroll-cue", { opacity: 0, duration: 1 }, "-=0.6");

  // La forma se encoge y gira con el scroll (render() lee scroll.p)
  gsap.to(scroll, {
    p: 1,
    ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
  });
  gsap.to(".hero-text", {
    opacity: 0,
    yPercent: -20,
    ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "60% top", scrub: true },
  });

  // Presentación: cada palabra se ilumina según avanza el scroll
  const statementWords = splitWords($("#statement"));
  gsap.fromTo(
    statementWords,
    { color: "#a1a1a6" },
    {
      color: "#1d1d1f",
      stagger: 0.1,
      ease: "none",
      scrollTrigger: { trigger: ".statement", start: "top 65%", end: "bottom 60%", scrub: true },
    }
  );

  // Títulos de sección: subida con máscara
  gsap.utils.toArray(".section-title").forEach((el) => {
    gsap.from(el, {
      yPercent: 40,
      opacity: 0,
      duration: 1.1,
      ease: "power4.out",
      scrollTrigger: { trigger: el, start: "top 88%" },
    });
  });

  // Experiencia: entradas con desplazamiento
  gsap.utils.toArray(".job").forEach((el) => {
    gsap.from(el, {
      opacity: 0,
      y: 80,
      duration: 1.1,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 85%" },
    });
  });

  gsap.utils.toArray(".edu-list li, .chip").forEach((el, i) => {
    gsap.from(el, {
      opacity: 0,
      y: 20,
      duration: 0.8,
      delay: (i % 6) * 0.05,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 92%", once: true },
    });
  });

  // Proyectos: scroll horizontal fijado (solo escritorio; en móvil el track se desliza a mano)
  if (isDesktop) {
    const track = $("#project-track");
    const distance = () => track.scrollWidth - innerWidth;
    gsap.to(track, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: "#proyectos",
        start: "top top",
        end: () => `+=${distance()}`,
        pin: ".projects-sticky",
        scrub: 1,
        invalidateOnRefresh: true,
      },
    });
  }

  setupContactMotion();
}
