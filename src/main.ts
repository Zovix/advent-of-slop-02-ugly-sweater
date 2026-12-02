const app = document.querySelector<HTMLElement>('#app');
if (app === null) throw new Error('Missing #app in index.html');

const appRoot = document.body;
const NS = 'http://www.w3.org/2000/svg';

const title = document.createElement('h1');
title.textContent = 'Ugly sweater';
const subtitle = document.createElement('p');
subtitle.className = 'subtitle';
subtitle.textContent = 'Pick your ugly — and make it yours.';

// --- The sweater ---
const stage = document.createElement('div');
stage.className = 'stage';

const svg = document.createElementNS(NS, 'svg');
svg.setAttribute('viewBox', '0 0 420 540');
svg.setAttribute('class', 'sweater');
svg.setAttribute('role', 'img');
svg.setAttribute('aria-label', 'An ugly Christmas sweater');

// Sweater body (knit silhouette)
const body = document.createElementNS(NS, 'path');
body.setAttribute('d', `
  M120 90 L60 110 L20 260 L80 290 L95 240 L95 500 Q210 530 325 500 L325 240 L340 290 L400 260 L360 110 L300 90
  Q260 130 210 130 Q160 130 120 90 Z`);
body.setAttribute('fill', '#8f1d2c');
body.setAttribute('stroke', '#4d0d17');
body.setAttribute('stroke-width', '4');
svg.appendChild(body);

// Knit pattern lines (style is user-controlled)
const knitGroup = document.createElementNS(NS, 'g');
for (let y = 170; y < 480; y += 42) {
  const line = document.createElementNS(NS, 'path');
  line.setAttribute('d', `M95 ${y} L325 ${y}`);
  line.setAttribute('stroke', '#6e1420');
  line.setAttribute('stroke-width', '6');
  line.setAttribute('stroke-dasharray', '10 8');
  knitGroup.appendChild(line);
}
svg.appendChild(knitGroup);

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

const cabin = document.createElementNS(NS, 'g');
cabin.innerHTML = `
  <rect x="150" y="265" width="70" height="50" fill="#6b3a1f" stroke="#3c2010" stroke-width="3"/>
  <polygon points="145,265 185,225 227,265" fill="#7a4a22" stroke="#3c2010" stroke-width="3"/>
  <rect x="170" y="285" width="20" height="22" fill="#ffd76a" class="cabin-glow" stroke="#a8641f" stroke-width="2"/>
  <rect x="196" y="282" width="16" height="16" fill="#ffd76a" class="cabin-glow" stroke="#a8641f" stroke-width="2"/>
`;
village.appendChild(cabin);

for (const [tx, ty, s] of [[118, 300, 1], [290, 295, 1.2]] as const) {
  const tree = document.createElementNS(NS, 'path');
  tree.setAttribute('d', `M${tx} ${ty} l${-14 * s} ${34 * s} h${28 * s} Z M${tx} ${ty - 22 * s} l${-11 * s} ${26 * s} h${22 * s} Z`);
  tree.setAttribute('fill', '#1e4d2e');
  village.appendChild(tree);
}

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

// Pom-poms (user-added)
const pomGroup = document.createElementNS(NS, 'g');
svg.appendChild(pomGroup);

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

// --- Customization panel ---
const panel = document.createElement('div');
panel.className = 'panel';

const swatchesRow = document.createElement('div');
swatchesRow.className = 'panel-row';
const swatchLabel = document.createElement('span');
swatchLabel.className = 'panel-label'; swatchLabel.textContent = 'Sweater';
swatchesRow.appendChild(swatchLabel);
const knitColors = [
  { name: 'Crimson', fill: '#8f1d2c', knit: '#6e1420' },
  { name: 'Forest', fill: '#1e4d2e', knit: '#123321' },
  { name: 'Navy', fill: '#1d3a6e', knit: '#12264a' },
  { name: 'Mustard', fill: '#b8860b', knit: '#7c5a07' },
  { name: 'Plum', fill: '#5b2a6e', knit: '#3d1c4b' },
];
const swatchButtons: HTMLButtonElement[] = [];
function applyKnit(fill: string, knit: string): void {
  body.setAttribute('fill', fill);
  for (const line of Array.from(knitGroup.children)) line.setAttribute('stroke', knit);
}
for (const [i, c] of knitColors.entries()) {
  const b = document.createElement('button');
  b.className = 'swatch'; b.title = c.name; b.setAttribute('aria-label', `Sweater color: ${c.name}`);
  b.style.background = c.fill;
  b.setAttribute('aria-pressed', String(i === 0));
  b.addEventListener('click', () => {
    applyKnit(c.fill, c.knit);
    swatchButtons.forEach((x) => x.setAttribute('aria-pressed', 'false'));
    b.setAttribute('aria-pressed', 'true');
  });
  swatchButtons.push(b);
  swatchesRow.appendChild(b);
}
panel.appendChild(swatchesRow);

const patternRow = document.createElement('div');
patternRow.className = 'panel-row';
const patternLabel = document.createElement('span');
patternLabel.className = 'panel-label'; patternLabel.textContent = 'Knit pattern';
patternRow.appendChild(patternLabel);
const patterns: Array<{ name: string; dash: string; width: string; cap: string; visible: boolean }> = [
  { name: 'Zigzag', dash: '10 8', width: '6', cap: 'butt', visible: true },
  { name: 'Stripes', dash: '', width: '7', cap: 'butt', visible: true },
  { name: 'Polka dots', dash: '0.1 20', width: '9', cap: 'round', visible: true },
  { name: 'Plain', dash: '', width: '7', cap: 'butt', visible: false },
];
const patternButtons: HTMLButtonElement[] = [];
function applyPattern(p: (typeof patterns)[number]): void {
  knitGroup.setAttribute('visibility', p.visible ? 'visible' : 'hidden');
  for (const line of Array.from(knitGroup.children)) {
    if (p.dash === '') line.removeAttribute('stroke-dasharray');
    else line.setAttribute('stroke-dasharray', p.dash);
    line.setAttribute('stroke-width', p.width);
    line.setAttribute('stroke-linecap', p.cap);
  }
}
for (const [i, p] of patterns.entries()) {
  const b = document.createElement('button');
  b.className = 'chip'; b.textContent = p.name;
  b.setAttribute('aria-pressed', String(i === 0));
  b.addEventListener('click', () => {
    applyPattern(p);
    patternButtons.forEach((x) => x.setAttribute('aria-pressed', 'false'));
    b.setAttribute('aria-pressed', 'true');
  });
  patternButtons.push(b);
  patternRow.appendChild(b);
}
panel.appendChild(patternRow);

const pomRow = document.createElement('div');
pomRow.className = 'panel-row';
const pomLabel = document.createElement('span');
pomLabel.className = 'panel-label'; pomLabel.textContent = 'Extras';
pomRow.appendChild(pomLabel);
const pomBtn = document.createElement('button');
pomBtn.className = 'pom-btn'; pomBtn.textContent = '+ Pom-pom';
const pomColors = ['#f3e9d2', '#ffd21f', '#ff8fe0', '#4dd2ff', '#7dff6a'];
let pomCount = 0;
pomBtn.addEventListener('click', () => {
  if (pomCount >= 12) return;
  pomCount++;
  const pom = document.createElementNS(NS, 'g');
  const cx = 120 + Math.random() * 160;
  const cy = 155 + Math.random() * 120;
  const r = 7 + Math.random() * 7;
  const c = pomColors[pomCount % pomColors.length]!;
  pom.innerHTML = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}" stroke="#00000033" stroke-width="2"/><circle cx="${cx - r * 0.3}" cy="${cy - r * 0.3}" r="${r * 0.35}" fill="#ffffff88"/>`;
  pomGroup.appendChild(pom);
});
pomRow.appendChild(pomBtn);
const note = document.createElement('span');
note.className = 'panel-label'; note.style.minWidth = '0'; note.textContent = 'Maximum 12 pom-poms. Go big or go home.';
pomRow.appendChild(note);
panel.appendChild(pomRow);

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
app.append(title, subtitle, stage, controls, panel, hint);
