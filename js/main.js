const heroCanvas = document.getElementById('heroCanvas');
const hCtx = heroCanvas.getContext('2d');
let W, H, starField, pulse = 0;

function resizeHero() {
  W = heroCanvas.width = window.innerWidth;
  H = heroCanvas.height = window.innerHeight;
}

function drawBg() {
  const g = hCtx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0,    '#020508');
  g.addColorStop(0.55, '#050a12');
  g.addColorStop(0.8,  '#071018');
  g.addColorStop(1,    '#0c1822');
  hCtx.fillStyle = g;
  hCtx.fillRect(0, 0, W, H);
}

function drawPlanet() {
  const cx = W * 0.80, cy = -H * 0.12, r = H * 0.74;
  // outer atmospheric glow
  const glow = hCtx.createRadialGradient(cx, cy, r * 0.65, cx, cy, r * 1.4);
  glow.addColorStop(0,   'rgba(74,158,255,0.07)');
  glow.addColorStop(0.6, 'rgba(74,158,255,0.03)');
  glow.addColorStop(1,   'rgba(74,158,255,0)');
  hCtx.fillStyle = glow;
  hCtx.beginPath();
  hCtx.arc(cx, cy, r * 1.4, 0, Math.PI * 2);
  hCtx.fill();
  // planet body
  const body = hCtx.createRadialGradient(cx - r*0.25, cy + r*0.25, r*0.05, cx, cy, r);
  body.addColorStop(0,   '#1e4570');
  body.addColorStop(0.35,'#0d2848');
  body.addColorStop(0.75,'#071830');
  body.addColorStop(1,   '#030e1e');
  hCtx.fillStyle = body;
  hCtx.beginPath();
  hCtx.arc(cx, cy, r, 0, Math.PI * 2);
  hCtx.fill();
  // rim light
  const rim = hCtx.createRadialGradient(cx, cy, r * 0.93, cx, cy, r * 1.06);
  rim.addColorStop(0,   'rgba(126,200,227,0)');
  rim.addColorStop(0.5, 'rgba(126,200,227,0.18)');
  rim.addColorStop(1,   'rgba(126,200,227,0)');
  hCtx.fillStyle = rim;
  hCtx.beginPath();
  hCtx.arc(cx, cy, r * 1.06, 0, Math.PI * 2);
  hCtx.fill();
}

function drawHorizon() {
  const groundY = H * 0.78;
  const intensity = 0.55 + 0.15 * Math.sin(pulse);

  // volumetric cone
  const cone = hCtx.createRadialGradient(W * 0.5, groundY, 0, W * 0.5, groundY, H * 0.55);
  cone.addColorStop(0,   `rgba(255,140,66,${0.22 * intensity})`);
  cone.addColorStop(0.3, `rgba(255,100,30,${0.10 * intensity})`);
  cone.addColorStop(0.7, `rgba(255,80,20,${0.03 * intensity})`);
  cone.addColorStop(1,   'rgba(255,80,20,0)');
  hCtx.fillStyle = cone;
  hCtx.fillRect(0, 0, W, H);

  // horizon line glow
  const hGlow = hCtx.createLinearGradient(0, groundY - 18, 0, groundY + 18);
  hGlow.addColorStop(0,   'rgba(255,179,71,0)');
  hGlow.addColorStop(0.5, `rgba(255,179,71,${0.55 * intensity})`);
  hGlow.addColorStop(1,   'rgba(255,179,71,0)');
  hCtx.fillStyle = hGlow;
  hCtx.fillRect(0, groundY - 18, W, 36);

  // ground plane
  const ground = hCtx.createLinearGradient(0, groundY, 0, H);
  ground.addColorStop(0,   '#0c1822');
  ground.addColorStop(0.3, '#080f18');
  ground.addColorStop(1,   '#050a12');
  hCtx.fillStyle = ground;
  hCtx.fillRect(0, groundY, W, H - groundY);

  // ground fog
  const fog = hCtx.createLinearGradient(0, groundY - 30, 0, groundY + 60);
  fog.addColorStop(0,   'rgba(12,24,34,0)');
  fog.addColorStop(0.5, 'rgba(12,24,34,0.45)');
  fog.addColorStop(1,   'rgba(12,24,34,0)');
  hCtx.fillStyle = fog;
  hCtx.fillRect(0, groundY - 30, W, 90);
}

function drawFigure() {
  const x = W * 0.5, y = H * 0.78;
  const s = H * 0.055;
  hCtx.save();
  hCtx.fillStyle = 'rgba(8,14,22,0.92)';
  // body
  hCtx.beginPath();
  hCtx.ellipse(x, y - s * 0.55, s * 0.13, s * 0.28, 0, 0, Math.PI * 2);
  hCtx.fill();
  // head
  hCtx.beginPath();
  hCtx.arc(x, y - s * 0.92, s * 0.11, 0, Math.PI * 2);
  hCtx.fill();
  // legs
  hCtx.beginPath();
  hCtx.moveTo(x - s * 0.08, y - s * 0.28);
  hCtx.lineTo(x - s * 0.12, y);
  hCtx.lineTo(x + s * 0.12, y);
  hCtx.lineTo(x + s * 0.08, y - s * 0.28);
  hCtx.fill();
  // subtle glow under feet
  const footGlow = hCtx.createRadialGradient(x, y, 0, x, y, s * 0.5);
  footGlow.addColorStop(0,   'rgba(255,140,66,0.12)');
  footGlow.addColorStop(1,   'rgba(255,140,66,0)');
  hCtx.fillStyle = footGlow;
  hCtx.beginPath();
  hCtx.ellipse(x, y, s * 0.5, s * 0.12, 0, 0, Math.PI * 2);
  hCtx.fill();
  hCtx.restore();
}

function drawAtmosphere() {
  const g = hCtx.createLinearGradient(0, H * 0.6, 0, H * 0.82);
  g.addColorStop(0, 'rgba(5,10,18,0)');
  g.addColorStop(1, 'rgba(5,10,18,0.6)');
  hCtx.fillStyle = g;
  hCtx.fillRect(0, H * 0.6, W, H * 0.22);
}

function render(t) {
  pulse = t * 0.0008;
  hCtx.clearRect(0, 0, W, H);
  drawBg();
  drawPlanet();
  starField.update(t * 0.001);
  starField.draw(hCtx);
  drawHorizon();
  drawAtmosphere();
  drawFigure();
  requestAnimationFrame(render);
}

// ── Lover Canvas ──
const loverCanvas = document.getElementById('loverCanvas');
const lCtx = loverCanvas.getContext('2d');
let lParticles = [];

function resizeLover() {
  loverCanvas.width  = loverCanvas.offsetWidth;
  loverCanvas.height = loverCanvas.offsetHeight;
  initLoverParticles();
}

function initLoverParticles() {
  lParticles = [];
  const n = 60;
  for (let i = 0; i < n; i++) {
    lParticles.push({
      x: Math.random() * loverCanvas.width,
      y: Math.random() * loverCanvas.height,
      r: Math.random() * 1.5 + 0.3,
      vy: -(Math.random() * 0.4 + 0.1),
      alpha: Math.random() * 0.5 + 0.1,
    });
  }
}

function renderLover(t) {
  const lw = loverCanvas.width, lh = loverCanvas.height;
  lCtx.clearRect(0, 0, lw, lh);
  // background
  const bg = lCtx.createLinearGradient(0, 0, 0, lh);
  bg.addColorStop(0, '#08060e');
  bg.addColorStop(1, '#120a18');
  lCtx.fillStyle = bg;
  lCtx.fillRect(0, 0, lw, lh);
  // warm center glow
  const glow = lCtx.createRadialGradient(lw/2, lh/2, 0, lw/2, lh/2, lw * 0.45);
  glow.addColorStop(0,   'rgba(255,140,66,0.12)');
  glow.addColorStop(0.5, 'rgba(180,80,180,0.06)');
  glow.addColorStop(1,   'rgba(0,0,0,0)');
  lCtx.fillStyle = glow;
  lCtx.fillRect(0, 0, lw, lh);
  // floating particles
  for (const p of lParticles) {
    p.y += p.vy;
    if (p.y < -5) { p.y = lh + 5; p.x = Math.random() * lw; }
    lCtx.save();
    lCtx.globalAlpha = p.alpha * (0.5 + 0.5 * Math.sin(t * 0.001 + p.x));
    lCtx.fillStyle = '#ffb347';
    lCtx.beginPath();
    lCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    lCtx.fill();
    lCtx.restore();
  }
  requestAnimationFrame(renderLover);
}

// ── Nav scroll ──
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 40);
});

// ── Init ──
window.addEventListener('resize', resizeHero);
resizeHero();
starField = new StarField(heroCanvas);
requestAnimationFrame(render);
resizeLover();
requestAnimationFrame(renderLover);
window.addEventListener('resize', resizeLover);
