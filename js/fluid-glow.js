// Ola de luz animada en WebGL, portada desde app-fluid-glow de clinily-angular (clinily-core).
// Una capa fija pegada al borde inferior de la pantalla. Su estado sale de la posición del
// scroll en cada frame (sin IntersectionObserver ni temporizadores), así que siempre coincide.

const VERT = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform float u_time;
uniform vec3 u_color;
uniform float u_intensity;
uniform float u_band;   // fracción de pantalla que ocupa la ola (0..1)
uniform float u_alpha;  // opacidad global según cuánto esté activa

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.55;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p *= 2.0;
    a *= 0.5;
  }
  return v;
}

float wave(float x, float t, float freq, float speed, float phase) {
  float h = sin(x * freq + t * speed + phase) * 0.5 + 0.5;
  h *= sin(x * freq * 0.37 - t * speed * 0.6 + phase * 1.7) * 0.5 + 0.5;
  float pulse = 0.55 + 0.45 * sin(t * 0.7 + phase * 2.3 + x * 0.8);
  return h * pulse;
}

void main() {
  // La ola se escala a la banda visible (la parte inferior del canvas). Las crestas máximas
  // (h2 llega a 0.82) caben en la banda, así que no se cortan por arriba.
  vec2 uv = gl_FragCoord.xy / u_resolution;
  uv.y /= max(u_band * 0.85, 0.001);
  float aspect = u_resolution.x / u_resolution.y;
  float t = u_time;
  float x = uv.x * max(aspect, 2.5);

  float warp = fbm(vec2(x * 0.6 + t * 0.08, uv.y * 1.2 - t * 0.15));
  float wx = x + (warp - 0.5) * 0.8;

  float h1 = 0.18 + 0.55 * wave(wx, t, 1.6, 0.45, 0.0);
  float h2 = 0.12 + 0.70 * wave(wx, t, 2.3, -0.35, 2.1);
  float h3 = 0.10 + 0.45 * wave(wx, t, 3.4, 0.6, 4.4);

  float l1 = smoothstep(h1, h1 * 0.15, uv.y);
  float l2 = smoothstep(h2, h2 * 0.1, uv.y);
  float l3 = smoothstep(h3, h3 * 0.2, uv.y);

  float intensity = max(max(l1 * 0.75, l2 * 0.6), l3 * 0.9);
  intensity = clamp(intensity + 0.15 * (l1 * l2 + l2 * l3), 0.0, 1.0);
  // Cuerpo fijo de la banda: siempre tiene altura visible, las crestas se montan encima
  intensity = max(intensity, smoothstep(0.55, 0.0, uv.y) * 0.7);

  // Fondo oscuro: la zona tenue es verde apagado en vez de blanco
  vec3 pale = u_color * 0.45;
  vec3 bright = mix(u_color, vec3(0.75, 1.0, 0.6), 0.25);
  vec3 col = mix(pale, u_color, smoothstep(0.1, 0.6, intensity));
  col = mix(col, bright, l3 * 0.35);

  float alpha = clamp(pow(intensity, 1.2) * 0.8 * u_intensity * u_alpha, 0.0, 1.0);
  gl_FragColor = vec4(col * alpha, alpha);
}
`;

const BAND_VH = 16; // altura de la banda asentada, en vh
const FULL_VH = 55; // al entrar, la ola sube hasta media pantalla
const ENTER_ZONE = 0.6; // fracción de la pantalla en la que se produce la entrada/salida
const ORIGIN_BOTTOM = 0;

function clamp01(v) {
  return Math.min(1, Math.max(0, v));
}

function hexToRgb(hex) {
  let h = hex.replace("#", "").trim();
  if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
  const n = parseInt(h, 16);
  if (h.length !== 6 || Number.isNaN(n)) return [0.13, 0.77, 0.37];
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function compile(gl, type, src) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

/**
 * Monta la ola dentro de `container` (capa fija abajo de la pantalla).
 * `triggers` son las secciones que la activan. El estado se recalcula con el scroll cada frame:
 *  - entrando: la ola sube desde el borde hasta ocupar la pantalla entera
 *  - dentro: se asienta como banda inferior
 *  - saliendo: se recoge hacia el borde
 */
export function mountFluidGlow(container, { color = "#22c55e", intensity = 1, triggers = [] } = {}) {
  const canvas = document.createElement("canvas");
  canvas.className = "glow-canvas";
  container.appendChild(canvas);

  const gl = canvas.getContext("webgl", { antialias: false, alpha: true, premultipliedAlpha: true });
  if (!gl) return false;

  const program = gl.createProgram();
  const vert = compile(gl, gl.VERTEX_SHADER, VERT);
  const frag = compile(gl, gl.FRAGMENT_SHADER, FRAG);
  if (!vert || !frag) return false;
  gl.attachShader(program, vert);
  gl.attachShader(program, frag);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false;
  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(program, "a_pos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const uResolution = gl.getUniformLocation(program, "u_resolution");
  const uTime = gl.getUniformLocation(program, "u_time");
  const uBand = gl.getUniformLocation(program, "u_band");
  const uAlpha = gl.getUniformLocation(program, "u_alpha");
  gl.uniform3f(gl.getUniformLocation(program, "u_color"), ...hexToRgb(color));
  gl.uniform1f(gl.getUniformLocation(program, "u_intensity"), intensity);

  // El canvas mide siempre la pantalla (a media resolución); la ola se recorta con clip-path
  const resize = () => {
    canvas.width = Math.max(1, Math.round(innerWidth * 0.5));
    canvas.height = Math.max(1, Math.round(innerHeight * 0.5));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uResolution, canvas.width, canvas.height);
  };
  resize();
  addEventListener("resize", resize);

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const start = performance.now();
  let lastClip = "";

  // Estado derivado del scroll: amount (0..1) y heightVh (cuánta pantalla ocupa)
  function measure() {
    const H = innerHeight;
    let amount = 0;
    let fill = 0;
    for (const el of triggers) {
      const r = el.getBoundingClientRect();
      const enter = clamp01((H - r.top) / (H * ENTER_ZONE)); // 0 con la sección debajo, 1 ya dentro
      const exit = clamp01(r.bottom / (H * ENTER_ZONE)); // 0 cuando la sección ya se fue por arriba
      const a = Math.min(enter, exit);
      if (a > amount) {
        amount = a;
        fill = clamp01(r.top / (H * 0.5)); // 1 mientras la sección entra desde abajo, 0 asentada
      }
    }
    return { amount, heightVh: amount * (BAND_VH + (FULL_VH - BAND_VH) * fill) };
  }

  const frame = (now) => {
    const { amount, heightVh } = measure();
    if (amount > 0) {
      const clip = `inset(${(100 - heightVh).toFixed(2)}% 0 0 ${ORIGIN_BOTTOM} )`;
      if (clip !== lastClip) {
        container.style.clipPath = clip;
        lastClip = clip;
      }
      gl.uniform1f(uBand, Math.max(heightVh / 100, 0.001));
      gl.uniform1f(uAlpha, amount);
      gl.uniform1f(uTime, reduce ? 0 : (now - start) / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    } else if (lastClip !== "inset(100% 0 0 0 )") {
      container.style.clipPath = "inset(100% 0 0 0)";
      lastClip = "inset(100% 0 0 0 )";
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  return true;
}
