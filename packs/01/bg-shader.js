// Crisp 2026 Procedural Iridescent Contour-Ribbon + Soft Blur + Analog Film Grain
// Clean studio center (#FBFBFD Light / #050608 Dark) with luminous, high-contrast
// chromatic contour ribbons hugging the top & bottom edges (inspired by the reference,
// using fresh sapphire/violet/ice/peach palettes — zero muddy brown/olive).

export function mountIridescentBg(canvas, mode = 0) {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'low-power' });
  if (!gl) return;

  const VS = `#version 300 es
  precision highp float;
  const vec2 P[3] = vec2[](vec2(-1.0,-1.0), vec2(3.0,-1.0), vec2(-1.0,3.0));
  out vec2 vUv;
  void main() {
    vUv = P[gl_VertexID] * 0.5 + 0.5;
    gl_Position = vec4(P[gl_VertexID], 0.0, 1.0);
  }`;

  const FS = `#version 300 es
  precision highp float;
  in vec2 vUv;
  out vec4 fragColor;

  uniform vec2 uRes;
  uniform float uTime;
  uniform float uMode; // 0.0 = Light, 1.0 = Dark

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 m = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = m * p * 1.95;
      a *= 0.5;
    }
    return v;
  }

  // Clean multi-stop chromatic contour bands (no muddy greens or browns)
  vec3 contourPaletteLight(float x) {
    // Crisp glacier blue -> soft iris violet -> coral-blush -> pure white core
    vec3 c0 = vec3(0.42, 0.64, 0.98); // glacier blue
    vec3 c1 = vec3(0.67, 0.54, 0.98); // iris violet
    vec3 c2 = vec3(0.99, 0.66, 0.72); // rose blush
    vec3 c3 = vec3(0.99, 0.99, 1.00); // luminous white core
    float t = fract(x);
    if (t < 0.33) return mix(c0, c1, smoothstep(0.0, 0.33, t));
    if (t < 0.66) return mix(c1, c2, smoothstep(0.33, 0.66, t));
    return mix(c2, c3, smoothstep(0.66, 1.0, t));
  }

  vec3 contourPaletteDark(float x) {
    // Electric indigo -> vibrant cobalt -> iridescent cyan-ice -> luminous silver-white core
    vec3 c0 = vec3(0.24, 0.14, 0.78); // deep indigo
    vec3 c1 = vec3(0.16, 0.48, 0.98); // electric cobalt
    vec3 c2 = vec3(0.72, 0.34, 0.94); // luminous orchid
    vec3 c3 = vec3(0.92, 0.96, 1.00); // silver-white caustic core
    float t = fract(x);
    if (t < 0.33) return mix(c0, c1, smoothstep(0.0, 0.33, t));
    if (t < 0.66) return mix(c1, c2, smoothstep(0.33, 0.66, t));
    return mix(c2, c3, smoothstep(0.66, 1.0, t));
  }

  vec3 evalScene(vec2 uv, float t) {
    float aspect = uRes.x / max(uRes.y, 1.0);
    vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

    // Organic flowing liquid warp
    vec2 q = vec2(
      fbm(p * 1.8 + vec2(0.4, t * 0.035)),
      fbm(p * 1.8 + vec2(5.2, -t * 0.03))
    );
    float f = fbm(p * 1.6 + 1.9 * q);

    // Top-right & bottom-left diagonal contour waves (clean calm studio middle!)
    float topWave = smoothstep(0.58, 0.98, uv.y + (q.x - 0.5) * 0.34 + (uv.x - 0.5) * 0.14);
    float botWave = smoothstep(0.42, 0.02, uv.y + (q.y - 0.5) * 0.34 - (uv.x - 0.5) * 0.14);
    float mask = clamp(topWave + botWave, 0.0, 1.0);

    // Sharp-ish iridescent contour rings inside the wave zones (like thermal/liquid ripples)
    float ringCoord = f * 3.1 + length(q) * 1.15;
    float brightCore = pow(smoothstep(0.45, 0.98, sin(ringCoord * 6.28318) * 0.5 + 0.5), 2.0);

    if (uMode < 0.5) {
      vec3 base = vec3(0.984, 0.986, 0.992); // #FBFBFD
      vec3 ribbon = contourPaletteLight(ringCoord * 0.45);
      ribbon = mix(ribbon, vec3(1.0), brightCore * 0.55);
      return mix(base, ribbon, pow(mask, 1.15) * 0.72);
    } else {
      vec3 base = vec3(0.022, 0.024, 0.032); // #060608
      vec3 ribbon = contourPaletteDark(ringCoord * 0.48);
      ribbon = mix(ribbon, vec3(0.95, 0.98, 1.0), brightCore * 0.52);
      return mix(base, ribbon, pow(mask, 1.2) * 0.85);
    }
  }

  void main() {
    // 5-tap velvety optical blur
    vec2 px = 1.0 / max(uRes, vec2(1.0));
    float blurR = 7.0;
    vec3 col = evalScene(vUv, uTime) * 0.36;
    col += evalScene(vUv + vec2( blurR,  blurR) * px, uTime) * 0.16;
    col += evalScene(vUv + vec2(-blurR,  blurR) * px, uTime) * 0.16;
    col += evalScene(vUv + vec2( blurR, -blurR) * px, uTime) * 0.16;
    col += evalScene(vUv + vec2(-blurR, -blurR) * px, uTime) * 0.16;

    // Fine tactile analog film grain
    float grain = hash(gl_FragCoord.xy + fract(uTime * 0.17) * 100.0) - 0.5;
    float gAmt = mix(0.026, 0.038, uMode);
    col += grain * gAmt;

    fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }`;

  const compile = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(s) || 'Shader error');
    }
    return s;
  };

  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VS));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const uRes = gl.getUniformLocation(prog, 'uRes');
  const uTime = gl.getUniformLocation(prog, 'uTime');
  const uMode = gl.getUniformLocation(prog, 'uMode');

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.max(1, Math.floor(rect.width * dpr));
    const h = Math.max(1, Math.floor(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    gl.viewport(0, 0, canvas.width, canvas.height);
  };

  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  const start = performance.now();
  function tick(now) {
    const t = (now - start) * 0.001;
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, t);
    gl.uniform1f(uMode, mode);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
