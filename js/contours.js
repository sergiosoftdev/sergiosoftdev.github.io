// Curvas de nivel de un terreno procedural que se mueve despacio, dibujadas con marching squares.
// El puntero levanta una colina bajo el cursor. Con movimiento reducido se pinta un solo fotograma.

const LEVELS = 9;
const CELL = 16; // px por celda de la rejilla

// Ruido de valor 3D (x, y, tiempo) con tabla de permutación fija
const perm = new Uint8Array(512);
{
  const p = Array.from({ length: 256 }, (_, i) => i);
  let seed = 1337;
  for (let i = 255; i > 0; i--) {
    seed = (seed * 16807) % 2147483647;
    const j = seed % (i + 1);
    [p[i], p[j]] = [p[j], p[i]];
  }
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
}
const fade = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;
const h = (x, y, z) => perm[perm[perm[x & 255] + (y & 255)] + (z & 255)] / 255;

function noise(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const u = fade(x - xi), v = fade(y - yi), w = fade(z - zi);
  const a = lerp(lerp(h(xi, yi, zi), h(xi + 1, yi, zi), u), lerp(h(xi, yi + 1, zi), h(xi + 1, yi + 1, zi), u), v);
  const b = lerp(lerp(h(xi, yi, zi + 1), h(xi + 1, yi, zi + 1), u), lerp(h(xi, yi + 1, zi + 1), h(xi + 1, yi + 1, zi + 1), u), v);
  return lerp(a, b, w);
}

const fbm = (x, y, z) => noise(x, y, z) * 0.6 + noise(x * 2.1, y * 2.1, z * 1.3) * 0.28 + noise(x * 4.3, y * 4.3, z * 1.7) * 0.12;

export function mountContours(canvas, { reduceMotion }) {
  const ctx = canvas.getContext("2d");
  let w = 0, h2 = 0, cols = 0, rows = 0, dpr = 1;
  let field = new Float32Array(0);
  let color = [242, 239, 232];
  let target = color.slice();
  const pointer = { x: -9999, y: -9999, k: 0, kt: 0 };
  let visible = true;
  let raf = 0;
  let last = 0;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h2 = canvas.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h2 * dpr);
    cols = Math.ceil(w / CELL) + 1;
    rows = Math.ceil(h2 / CELL) + 1;
    field = new Float32Array(cols * rows);
  }

  function sample(t) {
    const s = 0.0028;
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const x = i * CELL, y = j * CELL;
        let v = fbm(x * s, y * s, t);
        if (pointer.k > 0.001) {
          const dx = x - pointer.x, dy = y - pointer.y;
          v += 0.22 * pointer.k * Math.exp(-(dx * dx + dy * dy) / 26000);
        }
        field[j * cols + i] = v;
      }
    }
  }

  // Punto de cruce interpolado sobre una arista
  const cross = (a, b, iso) => (iso - a) / (b - a || 1e-6);

  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h2);
    ctx.lineWidth = 1;
    for (let l = 0; l < LEVELS; l++) {
      const iso = 0.3 + (l / (LEVELS - 1)) * 0.5;
      const major = l % 3 === 1;
      ctx.strokeStyle = `rgba(${color[0] | 0},${color[1] | 0},${color[2] | 0},${major ? 0.34 : 0.13})`;
      ctx.beginPath();
      for (let j = 0; j < rows - 1; j++) {
        for (let i = 0; i < cols - 1; i++) {
          const a = field[j * cols + i], b = field[j * cols + i + 1];
          const c = field[(j + 1) * cols + i + 1], d = field[(j + 1) * cols + i];
          const idx = (a > iso ? 8 : 0) | (b > iso ? 4 : 0) | (c > iso ? 2 : 0) | (d > iso ? 1 : 0);
          if (idx === 0 || idx === 15) continue;
          const x = i * CELL, y = j * CELL;
          const top = [x + CELL * cross(a, b, iso), y];
          const right = [x + CELL, y + CELL * cross(b, c, iso)];
          const bottom = [x + CELL * cross(d, c, iso), y + CELL];
          const left = [x, y + CELL * cross(a, d, iso)];
          const seg = (p, q) => { ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); };
          switch (idx) {
            case 1: case 14: seg(left, bottom); break;
            case 2: case 13: seg(bottom, right); break;
            case 3: case 12: seg(left, right); break;
            case 4: case 11: seg(top, right); break;
            case 6: case 9: seg(top, bottom); break;
            case 7: case 8: seg(left, top); break;
            case 5: seg(left, top); seg(bottom, right); break;
            case 10: seg(top, right); seg(left, bottom); break;
          }
        }
      }
      ctx.stroke();
    }
  }

  function frame(now) {
    raf = 0;
    if (!visible) return;
    // ~30 fps es de sobra para un movimiento tan lento
    if (now - last > 32) {
      last = now;
      pointer.k += (pointer.kt - pointer.k) * 0.08;
      for (let i = 0; i < 3; i++) color[i] += (target[i] - color[i]) * 0.06;
      sample(now * 0.00006);
      draw();
    }
    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (!raf && !reduceMotion) raf = requestAnimationFrame(frame);
  }

  resize();
  sample(0.4);
  draw();

  window.addEventListener("resize", () => {
    resize();
    sample(reduceMotion ? 0.4 : last * 0.00006);
    draw();
  });

  if (!reduceMotion) {
    canvas.parentElement.addEventListener("pointermove", (e) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.kt = 1;
    });
    canvas.parentElement.addEventListener("pointerleave", () => (pointer.kt = 0));
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    }).observe(canvas);
    start();
  }

  return {
    setColor(rgb) {
      target = rgb.slice();
      if (reduceMotion) {
        color = rgb.slice();
        draw();
      }
    },
  };
}
