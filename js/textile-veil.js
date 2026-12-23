/* ==========================================================================
   THE TECHNICAL MONOGRAPH — js/textile-veil.js
   WebGL Monochrome Glass-Block Wall & Fluted Textile Transition Veils
   ========================================================================== */

(function () {
  'use strict';

  const canvases = Array.from(document.querySelectorAll('canvas.textile-veil'));
  if (canvases.length === 0) return;

  const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let scrollVelocity = 0;
  let lastScrollY = window.scrollY;
  let pointerX = 0.5;
  let pointerY = 0.5;

  window.addEventListener('scroll', () => {
    const dy = window.scrollY - lastScrollY;
    lastScrollY = window.scrollY;
    scrollVelocity = Math.max(-1.4, Math.min(1.4, scrollVelocity + dy * 0.012));
  }, { passive: true });

  window.addEventListener('pointermove', (event) => {
    pointerX = event.clientX / Math.max(1, window.innerWidth);
    pointerY = event.clientY / Math.max(1, window.innerHeight);
  }, { passive: true });

  const VERT_SRC = `
    attribute vec2 aPos;
    varying vec2 vUv;
    void main() {
      vUv = aPos * 0.5 + 0.5;
      gl_Position = vec4(aPos, 0.0, 1.0);
    }
  `;

  const FRAG_SRC = `
    precision mediump float;
    varying vec2 vUv;
    uniform float uTime;
    uniform float uVel;
    uniform vec2 uMouse;
    uniform float uAspect;
    uniform float uMode;

    void main() {
      vec2 uv = clamp(vUv, 0.001, 0.999);
      float dist = distance(uv, uMouse);
      float breeze = exp(-dist * 3.4) * 0.10;

      if (uMode < 0.5) {
        // Mode 0: Architectural Frosted Glass-Block Lattice (#F7F7F5 -> #EFEFED)
        float rows = 3.0;
        float cols = max(6.0, floor(rows * uAspect + 0.5));
        vec2 cellUv = fract(vec2(uv.x * cols, uv.y * rows));
        vec2 cellId = floor(vec2(uv.x * cols, uv.y * rows));

        // 1px-feel crisp mortar joint & soft inner glass bevel
        float edgeX = smoothstep(0.0, 0.055, cellUv.x) * smoothstep(1.0, 0.945, cellUv.x);
        float edgeY = smoothstep(0.0, 0.07, cellUv.y) * smoothstep(1.0, 0.93, cellUv.y);
        float blockMask = edgeX * edgeY;

        // Subtle curved glass lens refraction inside each block
        float lens = sin(cellUv.x * 3.14159) * sin(cellUv.y * 3.14159);
        float wave = sin(uv.x * 6.0 + cellId.x * 0.55 - uTime * 0.45 + uVel * 1.6) * 0.5 + 0.5;
        float caustic = (lens * 0.14 + wave * 0.10 + breeze) * blockMask;

        float base = mix(0.937, 0.969, uv.y); // #EFEFED bottom to #F7F7F5 top
        float mortar = mix(0.76, base, blockMask);
        float luma = clamp(mortar - caustic * 0.24 + (lens * 0.045 * blockMask), 0.72, 0.98);
        gl_FragColor = vec4(luma, luma, luma, 1.0);
      } else {
        // Mode 1: Fluted Glass & Wind-Draped Sheer Textile Seam (#111111 -> #E6E6E3)
        float flutes = max(24.0, floor(uAspect * 12.0));
        float fluteX = fract(uv.x * flutes);
        float reedCurve = sin(fluteX * 3.14159);
        float reedShade = smoothstep(0.0, 0.2, fluteX) * smoothstep(1.0, 0.8, fluteX);

        float drapeWave = sin(uv.x * 5.2 - uTime * 0.52 + uVel * 1.4) * 0.14
                        + sin(uv.x * 11.4 + uTime * 0.30) * 0.05
                        + breeze * 0.35;

        float threshold = clamp(1.0 - uv.y + drapeWave + (reedCurve - 0.5) * 0.16, 0.0, 1.0);
        float blend = smoothstep(0.12, 0.88, threshold);

        float baseLuma = mix(0.067, 0.902, blend); // #111111 top to #E6E6E3 bottom
        float glassHighlight = (reedCurve * 0.18 - 0.06) * sin(blend * 3.14159) * reedShade;
        float luma = clamp(baseLuma + glassHighlight, 0.067, 0.93);
        gl_FragColor = vec4(luma, luma, luma, 1.0);
      }
    }
  `;

  function initWebGLVeil(canvas) {
    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      preserveDrawingBuffer: true
    });
    if (!gl) return null;

    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return null;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, 'uTime');
    const uVel = gl.getUniformLocation(prog, 'uVel');
    const uMouse = gl.getUniformLocation(prog, 'uMouse');
    const uAspect = gl.getUniformLocation(prog, 'uAspect');
    const uMode = gl.getUniformLocation(prog, 'uMode');
    const mode = Number(canvas.getAttribute('data-mode') || 0.0);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width * dpr));
      const h = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      return w / Math.max(1, h);
    };

    const draw = (timeSec) => {
      const aspect = resize();
      gl.useProgram(prog);
      gl.uniform1f(uTime, timeSec);
      gl.uniform1f(uVel, scrollVelocity);
      gl.uniform2f(uMouse, pointerX, 1.0 - pointerY);
      gl.uniform1f(uAspect, aspect);
      gl.uniform1f(uMode, mode);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    return { draw, resize };
  }

  const instances = canvases
    .map((canvas) => ({ canvas, renderer: initWebGLVeil(canvas), visible: true }))
    .filter((item) => item.renderer);

  if (instances.length === 0) return;

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const hit = instances.find((i) => i.canvas === entry.target);
        if (hit) hit.visible = entry.isIntersecting;
      });
    });
    instances.forEach((i) => obs.observe(i.canvas));
  }

  if (isReducedMotion) {
    instances.forEach((item) => item.renderer.draw(0.4));
    return;
  }

  const start = performance.now();
  const loop = (now) => {
    const elapsed = (now - start) * 0.001;
    scrollVelocity *= 0.9;
    instances.forEach((item) => {
      if (item.visible) item.renderer.draw(elapsed);
    });
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
})();
