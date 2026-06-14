/**
 * Partícules ambientals del hero — pols/pol·len daurat surant
 * ===========================================================
 * Dóna la sensació "viva" i cinematogràfica de les referències: motes de llum càlida
 * que pugen lentament amb una lleugera oscil·lació. Canvas 2D vanilla, molt lleuger.
 *
 * Rendiment (com demana el brief):
 *  - Nombre de partícules limitat segons amplada (menys a mòbil).
 *  - `devicePixelRatio` limitat a 2; sprite precalculat (radial gradient) → dibuix barat.
 *  - Es PAUSA quan el hero no és visible (IntersectionObserver) i en amagar la pestanya;
 *    `requestAnimationFrame` + `cancelAnimationFrame`.
 *  - Amb `prefers-reduced-motion: reduce` no s'executa.
 */

interface Mote {
  x: number;
  y: number;
  r: number;
  vy: number; // velocitat de pujada (px/s)
  sway: number; // amplitud d'oscil·lació lateral
  freq: number;
  phase: number;
  a: number; // opacitat
}

const canvas = document.getElementById('hero-ambient') as HTMLCanvasElement | null;
const hero = document.getElementById('inici');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (canvas && hero && !reduce) {
  const ctx = canvas.getContext('2d');
  if (ctx) startAmbient(canvas, ctx, hero);
}

function startAmbient(
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
  hero: HTMLElement,
): void {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let W = 0;
  let H = 0;

  function resize(): void {
    const r = hero.getBoundingClientRect();
    W = r.width;
    H = r.height;
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  // Sprite d'una mota (radial gradient crema→daurat→transparent) per dibuixar barat.
  const S = 64;
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = S;
  const sctx = sprite.getContext('2d')!;
  const grad = sctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  grad.addColorStop(0, 'rgba(244,236,224,0.95)');
  grad.addColorStop(0.45, 'rgba(200,162,75,0.45)');
  grad.addColorStop(1, 'rgba(200,162,75,0)');
  sctx.fillStyle = grad;
  sctx.fillRect(0, 0, S, S);

  const rnd = (a: number, b: number) => a + Math.random() * (b - a);
  const COUNT = W < 640 ? 22 : W < 1024 ? 36 : 52;
  const motes: Mote[] = Array.from({ length: COUNT }, () => ({
    x: rnd(0, W),
    y: rnd(0, H),
    r: rnd(1.2, 3.6),
    vy: rnd(6, 18),
    sway: rnd(8, 26),
    freq: rnd(0.3, 0.8),
    phase: rnd(0, Math.PI * 2),
    a: rnd(0.22, 0.65),
  }));

  // Pètals que cauen lentament (intensitat extra: com despresos del ram).
  interface Petal {
    x: number;
    y: number;
    size: number;
    rot: number;
    rotSpeed: number;
    vy: number;
    sway: number;
    freq: number;
    phase: number;
    color: string;
    a: number;
  }
  const PETAL_COLORS = ['#a52a35', '#7b1e2b', '#f4ece0'];
  const PCOUNT = W < 640 ? 6 : W < 1024 ? 10 : 15;
  const petals: Petal[] = Array.from({ length: PCOUNT }, () => ({
    x: rnd(0, W),
    y: rnd(-H, H),
    size: rnd(7, 16),
    rot: rnd(0, Math.PI * 2),
    rotSpeed: rnd(-0.02, 0.02),
    vy: rnd(12, 30),
    sway: rnd(16, 40),
    freq: rnd(0.25, 0.6),
    phase: rnd(0, Math.PI * 2),
    color: PETAL_COLORS[(Math.random() * PETAL_COLORS.length) | 0],
    a: rnd(0.28, 0.6),
  }));

  function drawPetal(p: Petal, x: number): void {
    ctx.save();
    ctx.translate(x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = p.a;
    ctx.fillStyle = p.color;
    const w = p.size * 0.6;
    const h = p.size;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(w, -h * 0.45, 0, -h);
    ctx.quadraticCurveTo(-w, -h * 0.45, 0, 0);
    ctx.fill();
    ctx.restore();
  }

  let rafId = 0;
  let last = performance.now();
  let running = false;
  let t = 0;

  function frame(now: number): void {
    if (!running) return;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    t += dt;

    ctx.clearRect(0, 0, W, H);
    for (const m of motes) {
      m.y -= m.vy * dt;
      if (m.y < -12) {
        m.y = H + 12;
        m.x = rnd(0, W);
      }
      const x = m.x + Math.sin(t * m.freq + m.phase) * m.sway;
      const d = m.r * 4;
      ctx.globalAlpha = m.a;
      ctx.drawImage(sprite, x - d / 2, m.y - d / 2, d, d);
    }
    for (const p of petals) {
      p.y += p.vy * dt;
      p.rot += p.rotSpeed;
      if (p.y - p.size > H + 10) {
        p.y = -10;
        p.x = rnd(0, W);
      }
      drawPetal(p, p.x + Math.sin(t * p.freq + p.phase) * p.sway);
    }
    ctx.globalAlpha = 1;
    rafId = requestAnimationFrame(frame);
  }

  function start(): void {
    if (running) return;
    running = true;
    last = performance.now();
    rafId = requestAnimationFrame(frame);
  }
  function stop(): void {
    running = false;
    cancelAnimationFrame(rafId);
  }

  // Pausa quan el hero surt de la vista (estalvi de CPU/bateria).
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start() : stop()),
      { threshold: 0 },
    );
    io.observe(hero);
  } else {
    start();
  }
  document.addEventListener('visibilitychange', () =>
    document.hidden ? stop() : start(),
  );
  window.addEventListener('pagehide', stop);
}
