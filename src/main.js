import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";
import { PROFILE, EXPERIENCE, PROJECTS } from "./data.js";

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (sel, root = document) => root.querySelector(sel);

gsap.registerPlugin(ScrollTrigger);

// ---------- Render del contenido ----------

function renderProfile() {
  $("#name").textContent = PROFILE.name;
  $("#tagline").textContent = PROFILE.tagline;
  $("#year").textContent = new Date().getFullYear();
  $("#intro").textContent = PROFILE.intro;
  $("#links").innerHTML = PROFILE.links
    .map((l) => `<a class="btn" href="${l.href}" target="_blank" rel="noopener noreferrer">${l.label}</a>`)
    .join("");
}

function renderExperience() {
  if (!EXPERIENCE.length) {
    $("#experience").hidden = true;
    return;
  }
  $("#timeline").innerHTML = EXPERIENCE.map(
    (e) => `
      <li class="step reveal">
        <span class="period">${e.period}</span>
        <h3>${e.role} <span class="muted">· ${e.company}</span></h3>
        <p>${e.summary}</p>
        <div class="chips">${e.stack.map((s) => `<span class="chip">${s}</span>`).join("")}</div>
      </li>`
  ).join("");
}

function renderProjects() {
  $("#project-grid").innerHTML = PROJECTS.map(
    (p) => `
      <article class="card reveal" style="--accent:${p.accent}">
        <div class="card-media"><img src="${p.image}" alt="Captura de ${p.title}" loading="lazy" /></div>
        <div class="card-body">
          <h3>${p.title}</h3>
          <p class="muted">${p.description}</p>
          <div class="chips">${p.stack.map((s) => `<span class="chip">${s}</span>`).join("")}</div>
          <div class="card-links">
            ${p.links.map((l) => `<a href="${l.href}" target="_blank" rel="noopener noreferrer">${l.label} ↗</a>`).join("")}
          </div>
        </div>
      </article>`
  ).join("");
}

renderProfile();
renderExperience();
renderProjects();

// ---------- Three.js: esfera de partículas + núcleo wireframe ----------

const canvas = $("#hero-canvas");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
camera.position.z = 6;

const COUNT = 2600;
const positions = new Float32Array(COUNT * 3);
for (let i = 0; i < COUNT; i++) {
  const theta = Math.random() * Math.PI * 2;
  const phi = Math.acos(Math.random() * 2 - 1);
  const r = 2.4 + (Math.random() - 0.5) * 0.5;
  positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
  positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
  positions[i * 3 + 2] = r * Math.cos(phi);
}
const particles = new THREE.Points(
  new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(positions, 3)),
  new THREE.PointsMaterial({ color: 0x00cc66, size: 0.025, transparent: true, opacity: 0.9 })
);
const core = new THREE.Mesh(
  new THREE.IcosahedronGeometry(1.3, 1),
  new THREE.MeshBasicMaterial({ color: 0x7b39ff, wireframe: true, transparent: true, opacity: 0.35 })
);
const group = new THREE.Group();
group.add(particles, core);
scene.add(group);

const pointer = { x: 0, y: 0 };
const scroll = { p: 0 };
addEventListener("pointermove", (e) => {
  pointer.x = (e.clientX / innerWidth) * 2 - 1;
  pointer.y = -((e.clientY / innerHeight) * 2 - 1);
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
new IntersectionObserver(([entry]) => (heroVisible = entry.isIntersecting)).observe(canvas);

function render() {
  const t = clock.getElapsedTime();
  group.rotation.y = t * 0.15 + pointer.x * 0.4 + scroll.p * Math.PI;
  group.rotation.x = pointer.y * 0.3;
  core.rotation.z = t * 0.1;
  renderer.render(scene, camera);
}

function loop() {
  if (heroVisible) render();
  requestAnimationFrame(loop);
}

if (reduceMotion) {
  render();
} else {
  loop();
}

// ---------- GSAP ----------

if (!reduceMotion) {
  gsap
    .timeline({ defaults: { ease: "power4.out" } })
    .from(".hero-eyebrow", { y: 20, opacity: 0, duration: 0.6 })
    .from(".hero-title .line > span", { yPercent: 110, duration: 1.1, stagger: 0.12 }, "-=0.3")
    .from(".hero-sub", { opacity: 0, y: 20, duration: 0.8 }, "-=0.7")
    .from(".btn", { opacity: 0, y: 16, stagger: 0.1, duration: 0.6 }, "-=0.5");

  // La esfera gira y se desplaza al hacer scroll por el hero
  gsap.to(scroll, {
    p: 1,
    ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
  });
  gsap.to(".hero-content", {
    yPercent: -30,
    opacity: 0,
    ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
  });

  gsap.utils.toArray(".reveal").forEach((el) => {
    gsap.from(el, {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 85%" },
    });
  });

  gsap.from(".timeline-line", {
    scaleY: 0,
    ease: "none",
    transformOrigin: "top",
    scrollTrigger: { trigger: "#experience", start: "top 60%", end: "bottom 80%", scrub: true },
  });

  // Tarjetas con inclinación siguiendo el cursor
  document.querySelectorAll(".card").forEach((card) => {
    const rx = gsap.quickTo(card, "rotationX", { duration: 0.4, ease: "power3" });
    const ry = gsap.quickTo(card, "rotationY", { duration: 0.4, ease: "power3" });
    card.style.transformPerspective = "900px";
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      ry(((e.clientX - r.left) / r.width - 0.5) * 8);
      rx(-((e.clientY - r.top) / r.height - 0.5) * 8);
    });
    card.addEventListener("pointerleave", () => {
      rx(0);
      ry(0);
    });
  });
}
