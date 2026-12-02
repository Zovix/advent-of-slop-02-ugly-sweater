const app = document.querySelector<HTMLElement>('#app');
if (app === null) throw new Error('Missing #app in index.html');

const appRoot = document.body;

const title = document.createElement('h1');
title.textContent = 'Ugly sweater';
const subtitle = document.createElement('p');
subtitle.className = 'subtitle';
subtitle.textContent = 'Pick your ugly.';

// --- The sweater ---
const stage = document.createElement('div');
stage.className = 'stage';

const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
svg.setAttribute('viewBox', '0 0 420 540');
svg.setAttribute('class', 'sweater');
svg.setAttribute('role', 'img');
svg.setAttribute('aria-label', 'An ugly Christmas sweater');

const NS = 'http://www.w3.org/2000/svg';

// Sweater body (knit silhouette)
const body = document.createElementNS(NS, 'path');
body.setAttribute('d', `
  M120 90 L60 110 L20 260 L80 290 L95 240 L95 500 Q210 530 325 500 L325 240 L340 290 L400 260 L360 110 L300 90
  Q260 130 210 130 Q160 130 120 90 Z`);
body.setAttribute('fill', '#8f1d2c');
body.setAttribute('stroke', '#4d0d17');
body.setAttribute('stroke-width', '4');
svg.appendChild(body);

// Knit zigzag lines
for (let y = 170; y < 480; y += 42) {
  const line = document.createElementNS(NS, 'path');
  line.setAttribute('d', `M95 ${y} L325 ${y}`);
  line.setAttribute('stroke', '#6e1420');
  line.setAttribute('stroke-width', '6');
  line.setAttribute('stroke-dasharray', '10 8');
  svg.appendChild(line);
}

// Collar
const collar = document.createElementNS(NS, 'path');
collar.setAttribute('d', 'M150 96 Q210 150 270 96 L255 78 Q210 118 165 78 Z');
collar.setAttribute('fill', '#f3e9d2');
collar.setAttribute('stroke', '#cbb88f');
collar.setAttribute('stroke-width', '3');
svg.appendChild(collar);

// --- Village scene (snow globe on the sweater) ---
const village = document.createElementNS(NS, 'g');
village.classList.add('village-only');

const globe = document.createElementNS(NS, 'circle');
globe.setAttribute('cx', '210'); globe.setAttribute('cy', '290'); globe.setAttribute('r', '115');
globe.setAttribute('fill', '#1d3a4f'); globe.setAttribute('stroke', '#f3e9d2'); globe.setAttribute('stroke-width', '6');
village.appendChild(globe);

const snow = document.createElementNS(NS, 'path');
snow.setAttribute('d', 'M100 330 Q210 260 320 330 L320 380 Q210 420 100 380 Z');
snow.setAttribute('fill', '#e8eef4');
village.appendChild(snow);

// Cabin
const cabin = document.createElementNS(NS, 'g');
cabin.innerHTML = `
  <rect x="150" y="265" width="70" height="50" fill="#6b3a1f" stroke="#3c2010" stroke-width="3"/>
  <polygon points="145,265 185,225 227,265" fill="#7a4a22" stroke="#3c2010" stroke-width="3"/>
  <rect x="170" y="285" width="20" height="22" fill="#ffd76a" class="cabin-glow" stroke="#a8641f" stroke-width="2"/>
  <rect x="196" y="282" width="16" height="16" fill="#ffd76a" class="cabin-glow" stroke="#a8641f" stroke-width="2"/>
`;
village.appendChild(cabin);

// Pine trees
for (const [tx, ty, s] of [[118, 300, 1], [290, 295, 1.2]] as const) {
  const tree = document.createElementNS(NS, 'path');
  tree.setAttribute('d', `M${tx} ${ty} l${-14 * s} ${34 * s} h${28 * s} Z M${tx} ${ty - 22 * s} l${-11 * s} ${26 * s} h${22 * s} Z`);
  tree.setAttribute('fill', '#1e4d2e');
  village.appendChild(tree);
}

// Toy train
const track = document.createElementNS(NS, 'path');
track.setAttribute('d', 'M105 355 L315 355'); track.setAttribute('stroke', '#d8b96a'); track.setAttribute('stroke-width', '4');
village.appendChild(track);
const trainOuter = document.createElementNS(NS, 'g');
trainOuter.setAttribute('transform', 'translate(105,345)');
const train = document.createElementNS(NS, 'g');
train.classList.add('train');
train.innerHTML = `
  <rect x="0" y="-18" width="26" height="14" rx="3" fill="#3b7dd8" stroke="#17365e" stroke-width="2"/>
  <rect x="26" y="-14" width="18" height="10" rx="2" fill="#d84a3b" stroke="#5e1717" stroke-width="2"/>
  <circle cx="7" cy="0" r="3.5" fill="#222"/>
  <circle cx="19" cy="0" r="3.5" fill="#222"/>
  <circle cx="34" cy="0" r="3.5" fill="#222"/>
`;
trainOuter.appendChild(train);
village.appendChild(trainOuter);

// Snowflakes
for (let i = 0; i < 8; i++) {
  const f = document.createElementNS(NS, 'circle');
  f.setAttribute('cx', String(120 + Math.random() * 180));
  f.setAttribute('cy', String(170 + Math.random() * 80));
  f.setAttribute('r', String(1.6 + Math.random() * 1.8));
  f.setAttribute('fill', '#ffffff');
  f.classList.add('snowflake');
  f.style.animationDelay = `${Math.random() * 9}s`;
  f.style.animationDuration = `${7 + Math.random() * 5}s`;
  village.appendChild(f);
}
svg.appendChild(village);

// --- Tinsel tornado ---
const tornado = document.createElementNS(NS, 'g');
tornado.classList.add('tinsel-only');
const swirl = document.createElementNS(NS, 'path');
swirl.setAttribute('d', 'M210 95 Q330 140 290 210 Q250 270 320 330 Q360 380 250 420 Q120 465 150 385 Q180 320 120 285 Q60 245 140 185 Q200 130 210 95 Z');
swirl.setAttribute('fill', '#e8c84a');
swirl.setAttribute('stroke', '#8a6a1a');
swirl.setAttribute('stroke-width', '4');
swirl.setAttribute('opacity', '0.92');
tornado.appendChild(swirl);
const colors = ['#ff4d4d', '#4dd2ff', '#ff8fe0', '#7dff6a', '#ffd21f'];
for (let i = 0; i < 7; i++) {
  const strand = document.createElementNS(NS, 'path');
  strand.setAttribute('d', `M${160 + Math.random() * 100} 110 Q${140 + Math.random() * 140} ${200 + Math.random() * 180} ${150 + Math.random() * 120} ${400 + Math.random() * 40}`);
  strand.setAttribute('stroke', colors[i % colors.length]!);
  strand.setAttribute('stroke-width', '5');
  strand.setAttribute('fill', 'none');
  strand.setAttribute('stroke-linecap', 'round');
  tornado.appendChild(strand);
}
for (let i = 0; i < 12; i++) {
  const bulb = document.createElementNS(NS, 'circle');
  const ang = (i / 12) * Math.PI * 2;
  bulb.setAttribute('cx', String(210 + Math.cos(ang) * (40 + (i % 3) * 28)));
  bulb.setAttribute('cy', String(250 + Math.sin(ang) * (80 + (i % 2) * 30)));
  bulb.setAttribute('r', '9');
  bulb.setAttribute('fill', colors[i % colors.length]!);
  bulb.setAttribute('stroke', '#fff');
  bulb.setAttribute('stroke-width', '2');
  bulb.classList.add('bulb');
  bulb.style.animationDelay = `${(i * 0.17) % 1.6}s`;
  tornado.appendChild(bulb);
}
svg.appendChild(tornado);
stage.appendChild(svg);

// Falling ornaments overlay (HTML, above the sweater)
const ornamentLayer = document.createElement('div');
ornamentLayer.className = 'tinsel-only';
ornamentLayer.style.cssText = 'position:absolute; inset:-6vh -8vw; pointer-events:none; overflow:visible;';
const ornamentEmojis = ['🔴', '🟡', '🟢', '🔵', '⭐', '❄️'];
for (let i = 0; i < 14; i++) {
  const o = document.createElement('div');
  o.className = 'ornament';
  o.textContent = ornamentEmojis[i % ornamentEmojis.length]!;
  o.style.cssText = `position:absolute; top:0; left:${Math.random() * 100}%; font-size:${1.1 + Math.random() * 1.2}rem; animation-duration:${4 + Math.random() * 5}s; animation-delay:${Math.random() * 6}s;`;
  ornamentLayer.appendChild(o);
}
stage.appendChild(ornamentLayer);

// --- Controls ---
const controls = document.createElement('div');
controls.className = 'controls';
const villageBtn = document.createElement('button');
villageBtn.className = 'mode'; villageBtn.textContent = 'Snow-globe village'; villageBtn.setAttribute('aria-pressed', 'true');
const tornadoBtn = document.createElement('button');
tornadoBtn.className = 'mode'; tornadoBtn.textContent = 'Tinsel tornado'; tornadoBtn.setAttribute('aria-pressed', 'false');
controls.append(villageBtn, tornadoBtn);

const hint = document.createElement('p');
hint.className = 'hint';
hint.textContent = 'Same sweater. Two aesthetics. The village is warm; the tornado is… so much more festive.';

function setMode(mode: 'village' | 'tornado'): void {
  appRoot.dataset.mode = mode;
  villageBtn.setAttribute('aria-pressed', String(mode === 'village'));
  tornadoBtn.setAttribute('aria-pressed', String(mode === 'tornado'));
}
villageBtn.addEventListener('click', () => setMode('village'));
tornadoBtn.addEventListener('click', () => setMode('tornado'));

appRoot.dataset.mode = 'village';
app.append(title, subtitle, stage, controls, hint);
