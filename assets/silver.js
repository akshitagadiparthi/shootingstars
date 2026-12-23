/* Liquid silver header logo. Lighting follows Meng To's animate-chrome-wordmarks skill (studio bands with a
   black horizon between two bright ones, a reflection sweep); the letters are inflated from a baked height
   map (logo_silver.png), and a liquid ripple settles after they arrive. Only the header wordmark uses it; tuned for its 30 px size (softer bevel, lighter horizon band). */
(function () {
const FRAG = `#version 300 es
precision highp float;
uniform sampler2D uAtlas; uniform vec2 uFieldSize; uniform float uTime; uniform vec2 uPointer;
in vec2 vUv; out vec4 outColor;
float H(vec2 uv) { vec3 t = texture(uAtlas, uv).rgb; return (t.r * 255.0 * 256.0 + t.g * 255.0) / 65535.0; }
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
void main() {
  vec2 px = 1.5 / uFieldSize;
  float cover = texture(uAtlas, vUv).b;
  float alpha = smoothstep(0.35, 0.65, cover) * smoothstep(0.0, 0.5, uTime);
  float hx = H(vUv + vec2(px.x, 0)) - H(vUv - vec2(px.x, 0));
  float hy = H(vUv + vec2(0, px.y)) - H(vUv - vec2(0, px.y));
  // liquid: a ripple that settles after the logo arrives, then a slow breathing surface
  float settle = exp(-uTime * 1.6);
  vec2 q = vUv * vec2(uFieldSize.x / uFieldSize.y, 1.0) * 9.0;
  float rip = (noise(q + uTime * 0.35) - 0.5) * (0.015 + 0.9 * settle);
  vec3 n = normalize(vec3(-hx * 4.5 + rip, hy * 4.5 + rip * 0.6, 1.0));
  vec3 ray = reflect(vec3(0, 0, -1), n);
  float drift = 0.04 * sin(0.5 * uTime + 2.5 * vUv.x) + 0.10 * uPointer.y;
  float h = 0.50 + 0.46 * ray.y + 0.30 * (0.50 - vUv.y) + drift + 0.10 * uPointer.x * ray.x;
  // silver studio: dark floor, floor bounce, black horizon, white sky, cool upper sky (night-blue page reflected)
  vec3 c = mix(vec3(0.42, 0.45, 0.52), vec3(0.74, 0.77, 0.84), smoothstep(0.05, 0.34, h));
  c = mix(c, vec3(0.30, 0.33, 0.40), smoothstep(0.37, 0.45, h));
  c = mix(c, vec3(0.97, 0.98, 1.0), smoothstep(0.45, 0.52, h));
  c = mix(c, vec3(0.52, 0.60, 0.80), smoothstep(0.60, 0.98, h));
  float fres = pow(1.0 - max(n.z, 0.0), 2.0);
  c += 0.25 * fres;
  float sweep = vUv.x + 0.1 * vUv.y - mix(-0.2, 1.3, smoothstep(0.6, 1.8, uTime));
  c += 0.45 * exp(-sweep * sweep / 0.0006);
  outColor = vec4(c * alpha, alpha);
}`;
const VERT = `#version 300 es
out vec2 vUv;
void main(){ vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); vUv = vec2(p.x, 1.0 - p.y); gl_Position = vec4(2.0*p-1.0, 0.0, 1.0); }`;
var host = document.querySelector('[data-silver]');
if (!host || !window.createImageBitmap) return;
var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
var pointer = { x: 0, y: 0, tx: 0, ty: 0 };
addEventListener('pointermove', function (e) { pointer.tx = e.clientX / innerWidth * 2 - 1; pointer.ty = e.clientY / innerHeight * 2 - 1; }, { passive: true });
fetch(host.getAttribute('data-silver')).then(function (r) { return r.blob(); }).then(function (b) { return createImageBitmap(b, { colorSpaceConversion: 'none' }); }).then(function (bitmap) {
  var canvas = document.createElement('canvas'); canvas.setAttribute('aria-hidden', 'true');
  var gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true });
  if (!gl) return;
  var pr = gl.createProgram();
  [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]].forEach(function (p) { var s = gl.createShader(p[0]); gl.shaderSource(s, p[1]); gl.compileShader(s); gl.attachShader(pr, s); });
  gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(function (p) { gl.texParameteri(gl.TEXTURE_2D, p[0], p[1]); });
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB8, gl.RGB, gl.UNSIGNED_BYTE, bitmap);
  gl.uniform2f(gl.getUniformLocation(pr, 'uFieldSize'), bitmap.width, bitmap.height);
  var uT = gl.getUniformLocation(pr, 'uTime'), uP = gl.getUniformLocation(pr, 'uPointer');
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  host.appendChild(canvas); host.classList.add('silver-on');
  var start = performance.now() - (still ? 6000 : 0), on = true;
  function draw(now) {
    pointer.x += (pointer.tx - pointer.x) * 0.06; pointer.y += (pointer.ty - pointer.y) * 0.06;
    var d = Math.min(2, devicePixelRatio || 1), w = Math.round(canvas.clientWidth * d), h = Math.round(canvas.clientHeight * d);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(uT, Math.max(0, (now - start) / 1000)); gl.uniform2f(uP, pointer.x, pointer.y);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (on && !still) requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
  document.addEventListener('visibilitychange', function () { on = !document.hidden; if (on && !still) requestAnimationFrame(draw); });
}).catch(function () {});
})();
