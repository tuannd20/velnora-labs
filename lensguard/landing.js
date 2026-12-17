document.querySelectorAll('.year').forEach(e => e.textContent = new Date().getFullYear());

const menu = document.getElementById('menu'), nav = document.getElementById('nav');
const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', () => setMenu(false));

if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

// Decorative radar: a sweeping line that lights up made-up blips
const canvas = document.getElementById('radar'), ctx = canvas.getContext('2d');
const blips = [
  { a: .6, d: .45, k: 'ble' }, { a: 1.9, d: .7, k: 'wifi' }, { a: 3.4, d: .3, k: 'ble' },
  { a: 4.4, d: .6, k: 'wifi' }, { a: 5.5, d: .8, k: 'ble' }, { a: 2.7, d: .55, k: 'wifi' }
];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let mode = 'both', angle = 0, last = 0, w = 0, h = 0;

function resize() {
  const r = devicePixelRatio || 1;
  w = canvas.clientWidth; h = canvas.clientHeight;
  canvas.width = w * r; canvas.height = h * r;
  ctx.setTransform(r, 0, 0, r, 0, 0);
  draw();
}
function draw() {
  ctx.clearRect(0, 0, w, h);
  const cx = w / 2, cy = h / 2, R = Math.min(w / 2, h / 2) * .92;
  ctx.strokeStyle = '#262e47'; ctx.lineWidth = 1;
  for (let i = 1; i <= 4; i++) { ctx.beginPath(); ctx.arc(cx, cy, R * i / 4, 0, Math.PI * 2); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(cx - R, cy); ctx.lineTo(cx + R, cy); ctx.moveTo(cx, cy - R); ctx.lineTo(cx, cy + R); ctx.stroke();
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(angle);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, R, -.6, 0); ctx.closePath();
  ctx.fillStyle = 'rgba(200,255,77,.16)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(R, 0); ctx.strokeStyle = '#c8ff4d'; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
  blips.forEach(b => {
    if (mode !== 'both' && b.k !== mode) return;
    const diff = ((angle - b.a) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
    const glow = still ? .8 : Math.max(.15, 1 - diff / 3.5);
    ctx.beginPath();
    ctx.arc(cx + Math.cos(b.a) * R * b.d, cy + Math.sin(b.a) * R * b.d, 6, 0, Math.PI * 2);
    ctx.fillStyle = (b.k === 'ble' ? 'rgba(139,123,255,' : 'rgba(255,122,102,') + glow + ')';
    ctx.fill();
  });
}
function loop(now) {
  const dt = Math.min((now - last) / 1000, .05); last = now;
  angle = (angle + dt * 1.2) % (Math.PI * 2);
  draw();
  requestAnimationFrame(loop);
}
document.querySelectorAll('[data-mode]').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', b === btn));
  mode = btn.dataset.mode;
  if (still) draw();
}));
addEventListener('resize', resize);
resize();
if (!still) requestAnimationFrame(loop);
