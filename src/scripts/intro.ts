/**
 * Animació d'intro amb <canvas> (vanilla JS, sense llibreries)
 * ============================================================
 * Fases (es produeix UN SOL COP en carregar la pàgina):
 *   1) CAIGUDA  (~2,5 s): pluja de pètals i florecillas estilitzades (vermell carmesí
 *      i crema) amb oscil·lació lateral tipus fulla que cau.
 *   2) ATRACCIÓ (~0,85 s): tots els pètals són atrets cap a la cantonada superior
 *      esquerra (posició del logo), on es reuneixen i el revelen.
 *   3) FINAL: el canvas fa fade-out, el logo queda fix al header i la pàgina és usable.
 *
 * Accessibilitat: amb `prefers-reduced-motion: reduce` NO s'executa; es mostra el logo.
 * Rendiment: nombre de partícules limitat segons amplada, devicePixelRatio ≤ 2,
 * requestAnimationFrame i cancelAnimationFrame en acabar + temporitzador de seguretat.
 */

const FALL_MS = 2500; // durada de la pluja
const GATHER_MS = 850; // durada de l'atracció cap al logo
const FADE_MS = 600; // durada del fade-out del canvas

// Colors de la paleta (estricta). Es ponderen perquè dominin el granat i el crema.
const PALETTE = ['#7b1e2b', '#a52a35', '#a52a35', '#f4ece0', '#f4ece0', '#c8a24b'];

const overlay = document.getElementById('intro-overlay');
const canvas = document.getElementById('intro-canvas') as HTMLCanvasElement | null;
const skipBtn = document.getElementById('intro-skip');
const logo = document.getElementById('site-logo');

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Mostra el logo del header (estat final). */
function revealLogo(): void {
  if (!logo) return;
  logo.style.opacity = '1';
  logo.style.transform = 'none';
}

/** Amaga momentàniament el logo mentre dura la intro. */
function hideLogo(): void {
  if (!logo) return;
  logo.style.opacity = '0';
  logo.style.transform = 'translateY(-4px) scale(0.96)';
}

// — Camí ràpid: sense canvas o amb moviment reduït, mostrem el logo i prou —
if (!overlay || !canvas || prefersReduced) {
  revealLogo();
  overlay?.remove();
} else {
  runIntro(canvas, overlay);
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

interface Petal {
  bx: number; // x base (l'oscil·lació es fa al voltant d'aquesta)
  y: number;
  size: number;
  rot: number;
  rotSpeed: number;
  fall: number; // velocitat de caiguda (px/s)
  swayAmp: number;
  swayFreq: number;
  swayPhase: number;
  color: string;
  flower: boolean; // true = floreta de 5 pètals; false = pètal solt
  drawX: number; // última x dibuixada (per a la fase d'atracció)
  sx: number; // posició d'inici de l'atracció
  sy: number;
}

function runIntro(canvas: HTMLCanvasElement, overlay: HTMLElement): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    revealLogo();
    overlay.remove();
    return;
  }

  overlay.hidden = false;
  hideLogo();

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let W = 0;
  let H = 0;

  function resize(): void {
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  // Nombre de partícules segons amplada (menys a mòbil per rendiment).
  const COUNT = W < 640 ? 28 : W < 1024 ? 48 : 70;

  const rnd = (min: number, max: number) => min + Math.random() * (max - min);

  const petals: Petal[] = Array.from({ length: COUNT }, () => {
    const size = rnd(10, 26);
    return {
      bx: rnd(0, W),
      // repartits per tota l'alçada (alguns ja visibles, altres per damunt)
      y: rnd(-H * 0.6, H),
      size,
      rot: rnd(0, Math.PI * 2),
      rotSpeed: rnd(-0.03, 0.03),
      fall: rnd(40, 110),
      swayAmp: rnd(14, 46),
      swayFreq: rnd(0.6, 1.4),
      swayPhase: rnd(0, Math.PI * 2),
      color: PALETTE[(Math.random() * PALETTE.length) | 0],
      flower: Math.random() < 0.22,
      drawX: 0,
      sx: 0,
      sy: 0,
    };
  });

  /** Punt cap on s'atrauen els pètals: el centre del logo del header. */
  function gatherTarget(): { x: number; y: number } {
    if (logo) {
      const r = logo.getBoundingClientRect();
      return { x: r.left + r.width * 0.5, y: r.top + r.height * 0.5 };
    }
    return { x: 64, y: 48 };
  }

  function drawPetal(
    x: number,
    y: number,
    size: number,
    rot: number,
    color: string,
    flower: boolean,
    alpha: number,
  ): void {
    ctx!.save();
    ctx!.translate(x, y);
    ctx!.rotate(rot);
    ctx!.globalAlpha = alpha;
    ctx!.fillStyle = color;

    if (flower) {
      // Floreta estilitzada: 5 pètals al voltant d'un cor daurat.
      for (let i = 0; i < 5; i++) {
        ctx!.rotate((Math.PI * 2) / 5);
        ctx!.beginPath();
        ctx!.ellipse(0, -size * 0.5, size * 0.26, size * 0.52, 0, 0, Math.PI * 2);
        ctx!.fill();
      }
      ctx!.fillStyle = '#c8a24b';
      ctx!.beginPath();
      ctx!.arc(0, 0, size * 0.22, 0, Math.PI * 2);
      ctx!.fill();
    } else {
      // Pètal solt: forma de fulla amb dues corbes quadràtiques.
      const w = size * 0.6;
      const h = size;
      ctx!.beginPath();
      ctx!.moveTo(0, 0);
      ctx!.quadraticCurveTo(w, -h * 0.45, 0, -h);
      ctx!.quadraticCurveTo(-w, -h * 0.45, 0, 0);
      ctx!.fill();
      // nervi central subtil
      ctx!.globalAlpha = alpha * 0.22;
      ctx!.strokeStyle = 'rgba(0,0,0,0.4)';
      ctx!.lineWidth = Math.max(0.6, size * 0.03);
      ctx!.beginPath();
      ctx!.moveTo(0, 0);
      ctx!.lineTo(0, -h);
      ctx!.stroke();
    }
    ctx!.restore();
  }

  const target = gatherTarget();
  const startTime = performance.now();
  let lastTime = startTime;
  let gatherStart = 0;
  let rafId = 0;
  let done = false;

  function cleanup(): void {
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resize);
    skipBtn?.removeEventListener('click', onSkip);
  }

  /** Tanca la intro (idempotent): revela el logo i fa fade-out del canvas. */
  function finish(): void {
    if (done) return;
    done = true;
    cleanup();
    revealLogo();
    overlay.style.opacity = '0';
    overlay.style.pointerEvents = 'none';
    window.setTimeout(() => overlay.remove(), FADE_MS);
  }

  function onSkip(): void {
    finish();
  }
  skipBtn?.addEventListener('click', onSkip);

  // Xarxa de seguretat: si rAF s'atura (pestanya en segon pla), tanca igualment.
  const safety = window.setTimeout(finish, FALL_MS + GATHER_MS + 400);

  function frame(now: number): void {
    if (done) return;
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    const elapsed = now - startTime;
    const tSec = elapsed / 1000;

    ctx!.clearRect(0, 0, W, H);

    const gathering = elapsed >= FALL_MS;

    if (gathering && gatherStart === 0) {
      gatherStart = now;
      for (const p of petals) {
        p.sx = p.drawX;
        p.sy = p.y;
      }
      revealLogo(); // el logo apareix mentre els pètals s'hi reuneixen
    }

    const gp = gathering ? Math.min((now - gatherStart) / GATHER_MS, 1) : 0;
    const e = easeInOutCubic(gp);

    for (const p of petals) {
      if (!gathering) {
        // Fase 1: caiguda amb oscil·lació lateral tipus fulla
        p.y += p.fall * dt;
        p.rot += p.rotSpeed;
        const x = p.bx + Math.sin(tSec * p.swayFreq + p.swayPhase) * p.swayAmp;
        p.drawX = x;
        if (p.y > H + 50) p.y = -50; // reciclatge vertical
        drawPetal(x, p.y, p.size, p.rot, p.color, p.flower, 1);
      } else {
        // Fase 2: atracció cap al logo (amb encongiment i desvaniment)
        const cx = p.sx + (target.x - p.sx) * e;
        const cy = p.sy + (target.y - p.sy) * e;
        const scale = 1 - 0.82 * e;
        const alpha = 1 - 0.92 * e;
        p.rot += p.rotSpeed * (1 - e);
        drawPetal(cx, cy, p.size * scale, p.rot, p.color, p.flower, alpha);
      }
    }

    if (gathering && gp >= 1) {
      window.clearTimeout(safety);
      finish();
      return;
    }
    rafId = requestAnimationFrame(frame);
  }

  rafId = requestAnimationFrame(frame);
}
