/* Portal V98.15 — motion background WebGL otimizado para baixa latência e alta fluidez.
   Efeito procedural original; nenhuma mídia ou código externo é incorporado. */
(() => {
  'use strict';
  const overlay = document.getElementById('portalIntro');
  const canvas = document.getElementById('portalIntroCanvas');
  if (!overlay || !canvas) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let closed = false;
  let raf = 0;
  let watchdog = 0;
  let gl = null;
  let start = 0;
  let resizeHandler = null;
  let contextLost = false;
  let resizeTimer = 0;
  const root = document.documentElement;
  root.classList.add('portal-booting');
  window.PORTAL_INTRO_DONE = false;
  const blockPointer = event => { event.preventDefault(); event.stopImmediatePropagation(); };

  // Reset the initial position before revealing the portal, even with an old hash.
  try {
    history.scrollRestoration = 'manual';
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  } catch (_) {}
  const revealHero = () => {
    if (root.classList.contains('portal-opening')) window.scrollTo({top:0,left:0,behavior:'instant'});
    root.classList.remove('portal-opening');
    root.classList.add('portal-revealing');
  };
  const onExitStart = event => {
    if (event.target === overlay && event.animationName === 'portal-intro-exit') revealHero();
  };
  const finish = () => {
    if (closed) return;
    closed = true;
    clearTimeout(watchdog);
    clearTimeout(resizeTimer);
    cancelAnimationFrame(raf);
    if (resizeHandler) window.removeEventListener('resize', resizeHandler);
    revealHero();
    overlay.style.display = 'none';
    overlay.hidden = true;
    overlay.removeEventListener('animationend', onEnd);
    overlay.removeEventListener('animationstart', onExitStart);
    ['click', 'dblclick', 'pointerdown', 'pointerup', 'wheel', 'touchmove'].forEach(type => overlay.removeEventListener(type, blockPointer));
    window.removeEventListener('keydown', onKey, true);
    window.removeEventListener('pagehide', finish);
    reducedMotion.removeEventListener?.('change', onMotion);
    document.removeEventListener('visibilitychange', onVisibility);
    root.classList.add('portal-intro-finished');
    window.PORTAL_INTRO_DONE = true;
    window.dispatchEvent(new Event('portal:intro-complete'));
    try { if (!contextLost) gl?.getExtension('WEBGL_lose_context')?.loseContext(); } catch (_) {}
  };
  const onEnd = event => {
    if (event.target === overlay && event.animationName === 'portal-intro-exit') finish();
  };
  const onKey = event => {
    if (['Escape', 'Tab', 'Enter', ' ', 'PageDown', 'PageUp', 'ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) event.preventDefault();
  };
  const onMotion = event => { if (event.matches) finish(); };
  const onVisibility = () => { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else if (!closed && resumeDraw) resumeDraw(); };
  let resumeDraw = null;
  if (reducedMotion.matches) { finish(); return; }

  const vertexSource = `
    attribute vec2 a_position;
    void main(){ gl_Position = vec4(a_position, 0.0, 1.0); }
  `;

  /*
   * Shader simplificado em relação à V98.13:
   * - mediump no fragment shader;
   * - uma única camada de ruído suave + deformações analíticas;
   * - sem grain por pixel e sem múltiplos FBM caros;
   * - resolução adaptativa menor, ampliada pelo navegador.
   * V98.15 preserva este desenho e limita o custo por orçamento de pixels;
   * a cadência final depende da GPU, do navegador e da carga do equipamento.
   */
  const fragmentSource = `
    precision mediump float;
    uniform vec2 u_resolution;
    uniform float u_time;

    float hash21(vec2 p){
      p = fract(p * vec2(123.34, 345.45));
      p += dot(p, p + 34.345);
      return fract(p.x * p.y);
    }
    float noise2(vec2 p){
      vec2 i=floor(p), f=fract(p);
      f=f*f*(3.0-2.0*f);
      float a=hash21(i), b=hash21(i+vec2(1.0,0.0));
      float c=hash21(i+vec2(0.0,1.0)), d=hash21(i+vec2(1.0,1.0));
      return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
    }
    mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
    float ribbon(vec2 p,float t,float phase,float a,float b){
      float y=a*sin(p.x*1.32+t*.58+phase)+b*sin(p.x*2.54-t*.31+phase*1.71);
      return abs(p.y-y);
    }
    void main(){
      vec2 res=max(u_resolution,vec2(1.0));
      vec2 uv=(2.0*gl_FragCoord.xy-res.xy)/min(res.x,res.y);
      float t=u_time;

      float n=noise2(uv*.82+vec2(t*.035,-t*.028));
      vec2 p=uv+vec2(
        .14*sin(uv.y*1.7+t*.42)+.09*(n-.5),
        .13*cos(uv.x*1.45-t*.36)-.07*(n-.5)
      );

      vec2 p1=rot(-.16)*p;
      vec2 p2=rot(.76)*(p+vec2(.34,-.08));
      vec2 p3=rot(-.91)*(p-vec2(.48,.17));
      float d1=ribbon(p1,t,0.0,.33,.13);
      float d2=ribbon(p2,t*.88,1.9,.29,.11);
      float d3=ribbon(p3,t*1.03,4.1,.26,.09);

      float r1=1.0-smoothstep(.11,.52,d1);
      float r2=1.0-smoothstep(.09,.41,d2);
      float r3=1.0-smoothstep(.08,.35,d3);
      float e1=1.0-smoothstep(.025,.095,abs(d1-.29));
      float e2=1.0-smoothstep(.020,.080,abs(d2-.22));
      float e3=1.0-smoothstep(.018,.072,abs(d3-.18));

      vec3 col=mix(vec3(.017,.017,.020),vec3(.044,.040,.045),.30+.45*n);
      vec3 red=vec3(.54,.018,.078);
      vec3 deepRed=vec3(.24,.006,.033);
      vec3 steel=vec3(.39,.41,.46);
      vec3 pearl=vec3(.77,.79,.83);

      col=mix(col,deepRed,r1*.58);
      col=mix(col,red,r2*.52);
      col=mix(col,steel,r3*.24);
      col+=e1*vec3(.22,.028,.052);
      col+=e2*vec3(.36,.07,.10);
      col+=e3*pearl*.17;
      col+=(r1*r2)*vec3(.10,.06,.07);

      float sheen=.5+.5*sin((p.x+p.y)*4.2-t*.62+n*2.4);
      col+=(e1+e2)*pow(sheen,5.0)*vec3(.12,.08,.09);

      float vignette=1.0-smoothstep(.58,1.62,length(uv*vec2(.82,1.0)));
      col*=.58+.42*vignette;
      col=pow(max(col,0.0),vec3(.92));
      gl_FragColor=vec4(col,1.0);
    }
  `;

  function shader(type, source) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, source);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      const message = gl.getShaderInfoLog(sh);
      gl.deleteShader(sh);
      throw new Error(message || 'Falha ao compilar shader');
    }
    return sh;
  }

  function startWebGL() {
    gl = canvas.getContext('webgl', {
      alpha:false, antialias:false, depth:false, stencil:false,
      premultipliedAlpha:false, preserveDrawingBuffer:false,
      powerPreference:'high-performance', desynchronized:true
    });
    if (!gl) return false;

    canvas.addEventListener('webglcontextlost', event => {
      event.preventDefault(); contextLost = true; cancelAnimationFrame(raf);
      overlay.classList.remove('portal-intro--webgl');
    }, {once:true});

    const program = gl.createProgram();
    gl.attachShader(program, shader(gl.VERTEX_SHADER, vertexSource));
    gl.attachShader(program, shader(gl.FRAGMENT_SHADER, fragmentSource));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) || 'Falha ao ligar programa WebGL');
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);
    const pos = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);
    const resolution = gl.getUniformLocation(program, 'u_resolution');
    const time = gl.getUniformLocation(program, 'u_time');

    // Fixed pixel budget, independent of DPR/4K. Abstract ribbons remain smooth when upscaled.
    let budget = (navigator.hardwareConcurrency || 8) <= 4 || matchMedia('(pointer: coarse)').matches ? 420000 : 650000;
    let lastTime = 0, sampleTotal = 0, sampleCount = 0, adapted = false;
    const resize = () => {
      const widthPx = Math.max(1, innerWidth), heightPx = Math.max(1, innerHeight);
      const scale = Math.min(.78, Math.sqrt(budget / (widthPx * heightPx)));
      const width = Math.max(1, Math.floor(widthPx * scale));
      const height = Math.max(1, Math.floor(heightPx * scale));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width; canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
      overlay.dataset.renderPixels = String(width * height);
    };
    resizeHandler = () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(resize, 120); };
    window.addEventListener('resize', resizeHandler, {passive:true});
    resize();

    start = performance.now();
    const draw = now => {
      raf = 0;
      if (closed || contextLost || document.hidden) return;
      // One bounded adjustment, never a per-frame allocation or oscillating quality level.
      if (!adapted && lastTime && now - lastTime < 150) {
        sampleTotal += now - lastTime; sampleCount++;
        if (sampleCount === 18) {
          adapted = true;
          if (sampleTotal / sampleCount > 22) { budget *= .60; resize(); }
        }
      }
      lastTime = now;
      gl.uniform2f(resolution, canvas.width, canvas.height);
      gl.uniform1f(time, (now - start) / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(draw);
    };
    resumeDraw = () => { lastTime = 0; if (!raf && !contextLost) raf = requestAnimationFrame(draw); };
    overlay.classList.add('portal-intro--webgl');
    raf = requestAnimationFrame(draw);
    return true;
  }

  const begin = () => {
    if (closed) return;
    overlay.addEventListener('animationend', onEnd);
    overlay.addEventListener('animationstart', onExitStart);
    ['click', 'dblclick', 'pointerdown', 'pointerup', 'wheel', 'touchmove'].forEach(type => overlay.addEventListener(type, blockPointer, {passive:false}));
    window.addEventListener('keydown', onKey, true);
    window.addEventListener('pagehide', finish, {once:true});
    document.addEventListener('visibilitychange', onVisibility);
    reducedMotion.addEventListener?.('change', onMotion);
    overlay.hidden = false;
    try { startWebGL(); } catch (error) {
      console.warn('Abertura WebGL indisponível; usando fallback CSS.', error);
    }
    overlay.classList.add('portal-intro--running');
    watchdog = window.setTimeout(finish, 2920);
  };
  // Parse the document first; expensive application scripts run only after the exit.
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', begin, {once:true});
  else begin();
})();
