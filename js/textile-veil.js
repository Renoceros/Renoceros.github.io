/* ==========================================================================
   THE TECHNICAL MONOGRAPH — js/textile-veil.js
   Zero-Idle-CPU WebGL Glass-Block & Fluted Textile Veils (Strict GLSL ES 1.00)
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
  let animTime = 0.4;
  let rafId = null;
  let lastFrameTime = 0;

  const VERT_SRC = `
    attribute vec2 aPos;
    varying vec2 vUv;
    void main() {
      vUv = aPos * 0.5 + 0.5;
      gl_Position = vec4(aPos, 0.0, 1.0);
    }
  `;

  // Strict GLSL ES 1.00: every smoothstep(a, b, x) strictly guarantees a < b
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
      float breeze = exp(-dist * 3.4) * 0.09;

      if (uMode < 0.5) {
        // Mode 0: Architectural Frosted Glass-Block Lattice (#F7F7F5 -> #EFEFED)
        float rows = 3.0;
        float cols = max(6.0, floor(rows * uAspect + 0.5));
        vec2 cellUv = fract(vec2(uv.x * cols, uv.y * rows));
        vec2 cellId = floor(vec2(uv.x * cols, uv.y * rows));

        float edgeX = smoothstep(0.0, 0.05, cellUv.x) * (1.0 - smoothstep(0.95, 1.0, cellUv.x));
        float edgeY = smoothstep(0.0, 0.065, cellUv.y) * (1.0 - smoothstep(0.935, 1.0, cellUv.y));
        float blockMask = edgeX * edgeY;

        float lens = sin(cellUv.x * 3.14159) * sin(cellUv.y * 3.14159);
        float wave = sin(uv.x * 6.0 + cellId.x * 0.55 - uTime * 0.9 + uVel * 1.6) * 0.5 + 0.5;
        float caustic = (lens * 0.14 + wave * 0.09 + breeze) * blockMask;

        float base = mix(0.937, 0.969, uv.y);
        float mortar = mix(0.79, base, blockMask);
        float luma = clamp(mortar - caustic * 0.20 + (lens * 0.04 * blockMask), 0.74, 0.98);
        gl_FragColor = vec4(luma, luma, luma, 1.0);
      } else {
        // Mode 1: Fluted Glass & Wind-Draped Sheer Textile Seam (#111111 -> #E6E6E3)
        float flutes = max(24.0, floor(uAspect * 12.0));
        float fluteX = fract(uv.x * flutes);
        float reedCurve = sin(fluteX * 3.14159);
        float reedShade = smoothstep(0.0, 0.2, fluteX) * (1.0 - smoothstep(0.8, 1.0, fluteX));

        float drapeWave = sin(uv.x * 5.2 - uTime * 0.9 + uVel * 1.4) * 0.14
                        + sin(uv.x * 11.4 + uTime * 0.45) * 0.05
                        + breeze * 0.35;

        float threshold = clamp(1.0 - uv.y + drapeWave + (reedCurve - 0.5) * 0.16, 0.0, 1.0);
        float blend = smoothstep(0.12, 0.88, threshold);

        float baseLuma = mix(0.067, 0.902, blend);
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
      preserveDrawingBuffer: false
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

    let aspect = 5.0;

    const syncSize = (widthCss, heightCss) => {
      const w = Math.max(1, Math.floor(widthCss));
      const h = Math.max(1, Math.floor(heightCss));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      aspect = w / Math.max(1, h);
    };

    const rect = canvas.getBoundingClientRect();
    syncSize(rect.width, rect.height);

    const draw = (timeSec) => {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(prog);
      gl.uniform1f(uTime, timeSec);
      gl.uniform1f(uVel, scrollVelocity);
      gl.uniform2f(uMouse, pointerX, 1.0 - pointerY);
      gl.uniform1f(uAspect, aspect);
      gl.uniform1f(uMode, mode);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    return { draw, syncSize };
  }

  const instances = canvases
    .map((canvas) => ({ canvas, renderer: initWebGLVeil(canvas), visible: true }))
    .filter((item) => item.renderer);

  if (instances.length === 0) return;

  const renderOnce = () => {
    instances.forEach((item) => {
      if (item.visible) item.renderer.draw(animTime);
    });
  };

  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver((entries) => {
      entries.forEach((entry) => {
        const hit = instances.find((i) => i.canvas === entry.target);
        if (hit && entry.contentRect) {
          hit.renderer.syncSize(entry.contentRect.width, entry.contentRect.height);
        }
      });
      renderOnce();
    });
    instances.forEach((i) => ro.observe(i.canvas));
  }

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const hit = instances.find((i) => i.canvas === entry.target);
        if (hit) {
          hit.visible = entry.isIntersecting;
          if (hit.visible) hit.renderer.draw(animTime);
        }
      });
    });
    instances.forEach((i) => io.observe(i.canvas));
  }

  // Initial static render (0% idle CPU/GPU)
  renderOnce();
  if (isReducedMotion) return;

  const wakeLoop = () => {
    if (rafId !== null) return;
    lastFrameTime = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastFrameTime) * 0.001);
      lastFrameTime = now;
      animTime += dt * (0.4 + Math.abs(scrollVelocity) * 1.4);
      scrollVelocity *= 0.86;
      renderOnce();

      if (Math.abs(scrollVelocity) > 0.015) {
        rafId = requestAnimationFrame(tick);
      } else {
        scrollVelocity = 0;
        rafId = null;
      }
    };
    rafId = requestAnimationFrame(tick);
  };

  window.addEventListener('scroll', () => {
    const dy = window.scrollY - lastScrollY;
    lastScrollY = window.scrollY;
    scrollVelocity = Math.max(-1.4, Math.min(1.4, scrollVelocity + dy * 0.012));
    wakeLoop();
  }, { passive: true });

  canvases.forEach((canvas) => {
    canvas.parentElement?.addEventListener('pointermove', (event) => {
      pointerX = event.clientX / Math.max(1, window.innerWidth);
      pointerY = event.clientY / Math.max(1, window.innerHeight);
      scrollVelocity = Math.max(scrollVelocity, 0.08);
      wakeLoop();
    }, { passive: true });
  });
})();
