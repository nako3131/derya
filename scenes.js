// Procedural ASCII + High-Craft Pixel-Art Engine for "Derya — Bir Affetme Hikayesi"
// Customized couple sprites (curly black hair + glasses boy, caramel-highlighted long hair girl)
// Florist tulip bouquet built entirely out of thousands of colored "DERYA" micro-text pixels!

const FONT_5X7 = {
  D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  '♥': ['01010', '11111', '11111', '11111', '01110', '00100', '00000'],
  ' ': ['000', '000', '000', '000', '000', '000', '000'],
};

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function hash(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

// ── GORGEOUS PAINTERLY 15-ROSE & TULIP FLORIST BOUQUET + 3D SWIRLING SPARKLE ENTRANCE ─
// Crystal-clear sculpted roses, velvety shaded petals, emerald leaves, pleated florist paper,
// satin pink ribbon bow, AND delicate glowing "DERYA SENİ SEVİYORUM" woven right onto every petal!
function createRoseData() {
  // 15 lush, unmistakable sculpted roses & tulips arranged in a rich florist dome
  const flowers = [
    // Back crown (ring 2)
    { x: -64, y: -116, s: 0.92, tilt: -0.32, type: 'rose',  ring: 2, pal: ['#ff9ec4', '#e83e79', '#7d0f39'] },
    { x: -24, y: -134, s: 0.98, tilt: -0.14, type: 'tulip', ring: 2, pal: ['#ffd699', '#f5983d', '#8c3b0a'] },
    { x: 22,  y: -134, s: 0.98, tilt: 0.14,  type: 'rose',  ring: 2, pal: ['#ff8aa0', '#d91e43', '#6b081d'] },
    { x: 64,  y: -116, s: 0.92, tilt: 0.32,  type: 'tulip', ring: 2, pal: ['#e6c7ff', '#a864f5', '#4b1f82'] },
    // Outer sides (ring 2)
    { x: -94, y: -82,  s: 0.90, tilt: -0.45, type: 'tulip', ring: 2, pal: ['#ffb8c9', '#ff5286', '#8f153e'] },
    { x: 94,  y: -82,  s: 0.90, tilt: 0.45,  type: 'rose',  ring: 2, pal: ['#ffc2b0', '#f7634d', '#8f2213'] },
    // Mid lush row (ring 1)
    { x: -54, y: -88,  s: 1.04, tilt: -0.22, type: 'rose',  ring: 1, pal: ['#fff6f9', '#f7dce6', '#a87d90'] },
    { x: -16, y: -96,  s: 1.08, tilt: -0.07, type: 'rose',  ring: 1, pal: ['#ff7fa1', '#d91a47', '#6e0720'] },
    { x: 20,  y: -96,  s: 1.08, tilt: 0.08,  type: 'tulip', ring: 1, pal: ['#ffb3d1', '#ff4d8c', '#8a1240'] },
    { x: 56,  y: -88,  s: 1.04, tilt: 0.22,  type: 'rose',  ring: 1, pal: ['#ffe3a6', '#f2a93b', '#874c0c'] },
    // Front lush row (ring 1 & hero ring 0)
    { x: -64, y: -48,  s: 0.98, tilt: -0.28, type: 'rose',  ring: 1, pal: ['#ffc6b8', '#f26a57', '#8a2318'] },
    { x: -30, y: -54,  s: 1.06, tilt: -0.12, type: 'tulip', ring: 0, pal: ['#ff88a8', '#e32450', '#700a23'] },
    { x: 30,  y: -54,  s: 1.06, tilt: 0.12,  type: 'rose',  ring: 0, pal: ['#fff5f8', '#f5d7e2', '#9e7586'] },
    { x: 64,  y: -48,  s: 0.98, tilt: 0.28,  type: 'tulip', ring: 1, pal: ['#e0beff', '#9c59eb', '#461d7a'] },
    // HERO FRONT-CENTER VELVET ROSE (ring 0)
    { x: 0,   y: -64,  s: 1.24, tilt: 0.0,   type: 'rose',  ring: 0, pal: ['#ffb0cb', '#e82357', '#6e0622'] },
  ];

  // Swirling 3D stardust sparkles for the dramatic cosmic entrance!
  const sparkles = [];
  const sparkColors = ['#ffd98e', '#ff7aa8', '#ff4778', '#fff0f5', '#c59cff', '#6ee8a2'];
  for (let i = 0; i < 190; i++) {
    const ang = hash(i * 19.3) * Math.PI * 2;
    const rad = 35 + hash(i * 47.1) * 210;
    sparkles.push({
      ang,
      rad,
      y0: (hash(i * 71.7) - 0.5) * 320,
      tx: (hash(i * 31.3) - 0.5) * 190,
      ty: -135 + hash(i * 89.1) * 220,
      col: sparkColors[i % sparkColors.length],
      size: 2.2 + hash(i * 53.9) * 3.4,
      delay: hash(i * 13.1) * 0.7,
      dir: i % 2 === 0 ? 1 : -1,
      phase: hash(i * 97.3) * 6.28,
    });
  }

  // Centerpiece glowing pixel "DERYA" inside the center hero rose (0, -64)
  const deryaPortalPixels = [];
  const word = 'DERYA';
  const charW = 5;
  const gap = 1.4;
  const totalCols = word.length * charW + (word.length - 1) * gap;
  const pixelStep = 1.3;
  const originX = -(totalCols * pixelStep) / 2;
  const originY = -64 - (7 * pixelStep) / 2;

  for (let ci = 0; ci < word.length; ci++) {
    const grid = FONT_5X7[word[ci]];
    for (let r = 0; r < grid.length; r++) {
      for (let c = 0; c < grid[r].length; c++) {
        if (grid[r][c] === '1') {
          deryaPortalPixels.push({
            x: originX + (ci * (charW + gap) + c) * pixelStep,
            y: originY + r * pixelStep,
            phase: hash(ci * 100 + r * 13 + c * 7) * 6.28,
          });
        }
      }
    }
  }

  return { flowers, sparkles, deryaPortalPixels };
}

// Helper: draw a genuinely gorgeous layered velvety ROSE on Canvas 2D
function drawSculptedRose(octx, x, y, s, tilt, pal) {
  const [hi, mid, lo] = pal;
  octx.save();
  octx.translate(x, y);
  octx.rotate(tilt);
  octx.scale(s, s);

  // Outer 6 wide scalloped rose petals
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.25;
    octx.save();
    octx.rotate(a);
    const g = octx.createRadialGradient(0, -10, 2, 0, -14, 18);
    g.addColorStop(0, lo);
    g.addColorStop(0.55, mid);
    g.addColorStop(1, hi);
    octx.fillStyle = g;
    octx.beginPath();
    octx.ellipse(0, -13, 12.5, 11.5, 0, 0, Math.PI * 2);
    octx.fill();
    octx.strokeStyle = 'rgba(255, 240, 246, 0.35)';
    octx.lineWidth = 0.65;
    octx.stroke();
    octx.restore();
  }

  // Mid 5 cupped overlapping petals
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 0.72;
    octx.save();
    octx.rotate(a);
    const g = octx.createRadialGradient(0, -6, 1, 0, -9, 13);
    g.addColorStop(0, lo);
    g.addColorStop(0.6, mid);
    g.addColorStop(1, hi);
    octx.fillStyle = g;
    octx.beginPath();
    octx.ellipse(0, -8.5, 9.2, 8.2, 0, 0, Math.PI * 2);
    octx.fill();
    octx.strokeStyle = 'rgba(255, 244, 248, 0.42)';
    octx.lineWidth = 0.6;
    octx.stroke();
    octx.restore();
  }

  // Inner spiral bud heart
  const coreG = octx.createRadialGradient(0, -2, 1, 0, 0, 9);
  coreG.addColorStop(0, '#ffe8b8');
  coreG.addColorStop(0.45, hi);
  coreG.addColorStop(1, lo);
  octx.fillStyle = coreG;
  octx.beginPath();
  octx.arc(0, 0, 8.2, 0, Math.PI * 2);
  octx.fill();

  // Delicate spiral crease lines inside the rose heart
  octx.strokeStyle = lo;
  octx.lineWidth = 0.9;
  octx.beginPath();
  for (let t = 0; t < 18; t++) {
    const ang = t * 0.55;
    const r = t * 0.42;
    const px = Math.cos(ang) * r;
    const py = Math.sin(ang) * r;
    if (t === 0) octx.moveTo(px, py);
    else octx.lineTo(px, py);
  }
  octx.stroke();

  // Crisp luminous micro-calligraphy "DERYA SENİ SEVİYORUM" curved gracefully on the rose petals!
  octx.fillStyle = 'rgba(255, 250, 240, 0.86)';
  octx.font = '600 2.15px "JetBrains Mono", monospace';
  octx.textAlign = 'center';
  octx.textBaseline = 'middle';
  octx.fillText('DERYA SENİ SEVİYORUM', 0, -14.5);
  octx.fillText('DERYA ♥', 0, 14.2);

  octx.restore();
}

// Helper: draw a genuinely gorgeous 3-petal cupped TULIP on Canvas 2D
function drawSculptedTulip(octx, x, y, s, tilt, pal) {
  const [hi, mid, lo] = pal;
  octx.save();
  octx.translate(x, y);
  octx.rotate(tilt);
  octx.scale(s, s);

  // Left & right side tulip petals
  for (const side of [-1, 1]) {
    octx.save();
    octx.rotate(side * 0.24);
    const g = octx.createLinearGradient(0, -24, 0, 16);
    g.addColorStop(0, hi);
    g.addColorStop(0.55, mid);
    g.addColorStop(1, lo);
    octx.fillStyle = g;
    octx.beginPath();
    octx.moveTo(0, 16);
    octx.bezierCurveTo(side * 18, 12, side * 17, -14, side * 4, -22);
    octx.bezierCurveTo(side * -4, -14, side * -6, 6, 0, 16);
    octx.fill();
    octx.strokeStyle = 'rgba(255, 245, 250, 0.35)';
    octx.lineWidth = 0.65;
    octx.stroke();
    octx.restore();
  }

  // Center overlapping chalice petal
  const cg = octx.createLinearGradient(0, -26, 0, 17);
  cg.addColorStop(0, hi);
  cg.addColorStop(0.52, mid);
  cg.addColorStop(1, lo);
  octx.fillStyle = cg;
  octx.beginPath();
  octx.moveTo(0, 17);
  octx.bezierCurveTo(-15, 12, -14, -16, 0, -25);
  octx.bezierCurveTo(14, -16, 15, 12, 0, 17);
  octx.fill();
  octx.strokeStyle = 'rgba(255, 248, 252, 0.45)';
  octx.lineWidth = 0.7;
  octx.stroke();

  // Micro-calligraphy on the tulip cup
  octx.fillStyle = 'rgba(255, 250, 242, 0.88)';
  octx.font = '600 2.05px "JetBrains Mono", monospace';
  octx.textAlign = 'center';
  octx.textBaseline = 'middle';
  octx.fillText('DERYA SENİ SEVİYORUM', 0, -6.5);
  octx.fillText('DERYA ♥', 0, 3.2);

  octx.restore();
}

function createStarfield(count) {
  const stars = [];
  for (let i = 0; i < count; i++) {
    stars.push({
      x: hash(i * 11.3),
      y: hash(i * 29.7),
      ang: hash(i * 73.9) * Math.PI * 2,
      rad: 0.06 + hash(i * 89.3) * 0.94,
      twinkle: hash(i * 101.7) * Math.PI * 2,
      glyph: i % 5 === 0 ? '✦' : i % 3 === 0 ? '·' : '*',
    });
  }
  return stars;
}

function createRaindrops(count) {
  const drops = [];
  for (let i = 0; i < count; i++) {
    drops.push({
      x: hash(i * 17.3),
      y: hash(i * 31.1),
      speed: 0.45 + hash(i * 53.7) * 0.55,
      len: 10 + hash(i * 71.9) * 14,
      alpha: 0.18 + hash(i * 97.3) * 0.4,
    });
  }
  return drops;
}

function createPetals(count) {
  const petals = [];
  const colors = ['#ff85b3', '#ffd1e3', '#f5c97b', '#c9a0ff', '#ff5c93'];
  for (let i = 0; i < count; i++) {
    petals.push({
      x: hash(i * 13.7),
      y: hash(i * 23.9),
      vx: -0.02 + hash(i * 41.3) * 0.04,
      vy: 0.03 + hash(i * 59.1) * 0.05,
      phase: hash(i * 83.7) * Math.PI * 2,
      color: colors[i % colors.length],
      glyph: i % 4 === 0 ? '❀' : i % 2 === 0 ? '·' : '✦',
      size: 9 + hash(i * 109.1) * 7,
    });
  }
  return petals;
}

// ── High-Craft Custom Couple Pixel-Art Sprites ─────────────────────────────
// Boy: Voluminous curly black hair, sleek black glasses, stylish black outfit
// Girl (Derya): Long chestnut-brown hair with golden caramel highlights, winged eyes, black outfit
function px(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

function drawCurlyHair(ctx, cx, cy, p) {
  // Lush fluffy black curls silhouette with subtle charcoal highlight curls!
  const puffs = [
    [-4.2, -3.2, 2.5, '#0b0c12'],
    [-2.4, -4.6, 2.8, '#0b0c12'],
    [0.0,  -5.0, 3.0, '#0e1018'],
    [2.4,  -4.5, 2.7, '#0b0c12'],
    [4.0,  -3.0, 2.3, '#0b0c12'],
    [-4.6, -1.0, 2.3, '#10121c'],
    [-3.4, -2.5, 2.2, '#141724'],
    [-1.2, -3.6, 2.4, '#181c2b'],
    [1.4,  -3.5, 2.4, '#141724'],
    [3.4,  -1.8, 2.0, '#10121c'],
    [-4.0,  0.8, 2.0, '#0d0f17'],
    [-3.0,  1.8, 1.7, '#0b0c12'],
  ];
  for (const [ox, oy, r, col] of puffs) {
    px(ctx, cx + (ox - r * 0.5) * p, cy + (oy - r * 0.5) * p, r * p, r * p, col);
  }
  // Tiny curl texture highlights (makes curls read unmistakably as curly hair!)
  const curls = [
    [-2.8, -4.2], [-0.8, -4.7], [1.5, -4.3], [-3.8, -2.0],
    [-1.8, -2.8], [0.6, -3.1], [2.6, -2.4], [-3.6, -0.2],
  ];
  for (const [ox, oy] of curls) {
    px(ctx, cx + ox * p, cy + oy * p, p * 0.85, p * 0.65, '#2b3045');
  }
}

function drawBoy(ctx, x, y, scale, t, opts = {}) {
  const {
    facing = 1,
    walking = false,
    sad = false,
    happy = false,
    reaching = false,
    holdingBouquet = false,
    lookBack = false,
    alpha = 1,
  } = opts;

  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha *= alpha;
  const p = 2.6 * scale;
  const dir = facing;

  const bob = walking ? Math.abs(Math.sin(t * 6.5)) * -p * 1.1 : happy ? Math.sin(t * 3.2) * -p * 0.7 : Math.sin(t * 1.8) * p * 0.25;
  const stride = walking ? Math.sin(t * 6.5) * p * 2.8 : 0;
  const headDrop = sad ? p * 1.2 : 0;

  // Ground shadow
  ctx.fillStyle = 'rgba(0,0,0,0.38)';
  ctx.beginPath();
  ctx.ellipse(0, 0, p * 5.8, p * 1.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(0, bob);
  ctx.scale(dir, 1);

  // Dark jeans / trousers
  px(ctx, -p * 2.2 + stride * 0.55, -p * 9.5, p * 2.0, p * 8.4, '#141724');
  px(ctx, p * 0.4 - stride * 0.55, -p * 9.5, p * 2.0, p * 8.4, '#1c2030');
  // Sneakers with crisp white sole
  px(ctx, -p * 2.3 + stride * 0.55, -p * 1.5, p * 2.7, p * 1.1, '#12141c');
  px(ctx, -p * 2.3 + stride * 0.55, -p * 0.5, p * 2.7, p * 0.5, '#d7deed');
  px(ctx, p * 0.3 - stride * 0.55, -p * 1.5, p * 2.7, p * 1.1, '#181b26');
  px(ctx, p * 0.3 - stride * 0.55, -p * 0.5, p * 2.7, p * 0.5, '#d7deed');

  // Black fitted hoodie / t-shirt (matching his black outfit in the photo!)
  px(ctx, -p * 3.5, -p * 20.0, p * 7.0, p * 11.0, '#12141c');
  px(ctx, -p * 3.0, -p * 19.6, p * 5.8, p * 10.2, '#1a1d28');
  // Subtle collar & shoulder highlight
  px(ctx, -p * 1.6, -p * 20.2, p * 3.2, p * 1.0, '#2a2f42');
  px(ctx, p * 2.4, -p * 19.4, p * 1.0, p * 9.0, '#242838');

  // Arms
  if (holdingBouquet || reaching) {
    px(ctx, p * 1.8, -p * 18.0, p * 5.4, p * 1.9, '#1a1d28');
    px(ctx, p * 6.8, -p * 18.1, p * 1.5, p * 1.6, '#f2cbb4');
  } else if (happy) {
    px(ctx, -p * 4.4, -p * 18.8, p * 1.6, p * 6.5, '#171a24');
    px(ctx, p * 2.9, -p * 18.8, p * 1.6, p * 6.5, '#1f2330');
    px(ctx, p * 3.0, -p * 12.6, p * 1.4, p * 1.4, '#f2cbb4');
  } else {
    px(ctx, -p * 1.4 - stride * 0.35, -p * 18.4, p * 1.9, p * 7.4, '#222636');
    px(ctx, -p * 1.3 - stride * 0.35, -p * 11.4, p * 1.5, p * 1.3, '#f2cbb4');
  }

  // Neck
  px(ctx, -p * 1.0, -p * 21.5 + headDrop * 0.5, p * 2.1, p * 1.8, '#e6bda6');

  // Head
  const headX = (sad ? p * 0.5 : 0) + (lookBack ? -p * 0.7 : 0);
  const headY = -p * 26.8 + headDrop;
  px(ctx, -p * 2.5 + headX, headY, p * 5.4, p * 5.6, '#f3ceb8');
  // Ear & soft cheek shadow
  px(ctx, -p * 2.9 + headX, headY + p * 2.2, p * 0.9, p * 1.5, '#e8beaa');
  px(ctx, -p * 2.3 + headX, headY + p * 4.5, p * 4.8, p * 1.0, '#e3b8a2');

  // Voluminous black curly hair crown!
  drawCurlyHair(ctx, headX + p * 0.1, headY + p * 1.2, p);

  // Sleek dark glasses (matching his glasses in the photo!)
  const gx = lookBack ? -p * 1.9 + headX : p * 0.2 + headX;
  const gy = headY + p * 2.0;
  // Glasses frame
  px(ctx, gx - p * 0.2, gy, p * 2.8, p * 1.7, '#12141c');
  // Glass lens shine
  px(ctx, gx + p * 0.2, gy + p * 0.35, p * 2.0, p * 1.0, 'rgba(175, 215, 255, 0.35)');
  // Eye behind lens
  px(ctx, gx + p * 1.1, gy + p * 0.5, p * 0.75, p * 0.75, '#131520');
  // Glasses temple arm to ear
  px(ctx, -p * 2.4 + headX, gy + p * 0.4, p * 2.5, p * 0.45, '#12141c');

  // Expression (subtle smile when happy, quiet line when sad)
  if (happy) {
    px(ctx, p * 1.0 + headX, headY + p * 4.1, p * 1.3, p * 0.55, '#c97878');
  } else if (sad) {
    px(ctx, p * 0.9 + headX, headY + p * 4.3, p * 1.1, p * 0.45, '#b88378');
  }

  ctx.restore();
  ctx.restore();
}

function drawGirl(ctx, x, y, scale, t, opts = {}) {
  const {
    facing = 1,
    walking = false,
    crying = false,
    sad = false,
    happy = false,
    reaching = false,
    alpha = 1,
  } = opts;

  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha *= alpha;
  const p = 2.5 * scale;
  const dir = facing;

  const sob = crying ? Math.sin(t * 9.0) * p * 0.45 : 0;
  const bob = walking ? Math.abs(Math.sin(t * 6.2)) * -p * 1.0 : happy ? Math.sin(t * 3.4 + 0.8) * -p * 0.75 : Math.sin(t * 1.9 + 1.0) * p * 0.25;
  const stride = walking ? Math.sin(t * 6.2) * p * 2.5 : 0;
  const headDrop = crying || sad ? p * 1.3 : 0;
  const hairSway = Math.sin(t * 2.7) * p * 1.0;

  // Ground shadow
  ctx.fillStyle = 'rgba(0,0,0,0.38)';
  ctx.beginPath();
  ctx.ellipse(0, 0, p * 5.6, p * 1.4, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(0, bob + sob * 0.45);
  ctx.scale(dir, 1);

  // Back layer of long chestnut-brown hair with golden caramel highlights!
  px(ctx, -p * 4.6 - hairSway * 0.45, -p * 24.4 + headDrop, p * 3.8, p * 13.5, '#4a2b1d');
  px(ctx, -p * 5.4 - hairSway * 0.8, -p * 19.2 + headDrop, p * 2.4, p * 9.6, '#5c3824');
  // Golden caramel balayage highlight streaks in her long hair!
  px(ctx, -p * 4.0 - hairSway * 0.55, -p * 22.8 + headDrop, p * 1.2, p * 10.6, '#b88248');
  px(ctx, -p * 4.9 - hairSway * 0.75, -p * 17.6 + headDrop, p * 0.9, p * 7.2, '#d4a162');

  // Legs
  px(ctx, -p * 1.9 + stride * 0.5, -p * 8.4, p * 1.6, p * 7.6, '#f0c9b4');
  px(ctx, p * 0.5 - stride * 0.5, -p * 8.4, p * 1.6, p * 7.6, '#e3ba9f');
  // Stylish dark boots/shoes
  px(ctx, -p * 2.0 + stride * 0.5, -p * 1.5, p * 2.3, p * 1.5, '#19141d');
  px(ctx, p * 0.4 - stride * 0.5, -p * 1.5, p * 2.3, p * 1.5, '#1f1824');

  // Sleek black top + dark flared dress/skirt (matching her dark outfit in the photo!)
  px(ctx, -p * 3.0, -p * 19.0, p * 6.0, p * 6.8, '#17151f');
  px(ctx, -p * 3.9, -p * 12.6, p * 7.8, p * 5.2, '#1d1928');
  // Soft rose-gold waist belt / highlight accent so she pops cleanly on dark scenes
  px(ctx, -p * 3.0, -p * 13.0, p * 6.0, p * 0.85, '#c9688b');
  px(ctx, -p * 1.2, -p * 18.4, p * 2.6, p * 5.4, '#241f30');

  // Arms
  if (crying) {
    px(ctx, p * 0.8, -p * 20.8 + headDrop, p * 2.0, p * 4.4, '#221d2d');
    px(ctx, p * 1.3, -p * 22.0 + headDrop, p * 1.4, p * 1.5, '#f8d7c5');
  } else if (reaching) {
    px(ctx, p * 1.6, -p * 17.5, p * 5.0, p * 1.6, '#221d2d');
    px(ctx, p * 6.2, -p * 17.6, p * 1.4, p * 1.4, '#f8d7c5');
  } else if (happy) {
    px(ctx, -p * 3.8, -p * 18.0, p * 1.5, p * 5.8, '#1f1a29');
    px(ctx, p * 2.4, -p * 18.0, p * 1.6, p * 5.8, '#282236');
    px(ctx, p * 2.5, -p * 12.5, p * 1.3, p * 1.3, '#f8d7c5');
  } else {
    px(ctx, -p * 1.0 - stride * 0.3, -p * 17.8, p * 1.6, p * 6.6, '#262033');
    px(ctx, -p * 0.9 - stride * 0.3, -p * 11.5, p * 1.3, p * 1.2, '#f8d7c5');
  }

  // Neck
  px(ctx, -p * 0.9, -p * 20.6 + headDrop * 0.5, p * 1.8, p * 1.8, '#ecc4ae');

  // Head
  const headY = -p * 25.8 + headDrop;
  px(ctx, -p * 2.4, headY, p * 5.0, p * 5.4, '#f8d8c6');
  // Soft rosy blush
  px(ctx, p * 0.4, headY + p * 3.2, p * 1.3, p * 0.75, 'rgba(255, 130, 160, 0.45)');

  // Hair crown + framing caramel-blonde front strands (exact signature look from photo!)
  px(ctx, -p * 3.2, headY - p * 1.5, p * 6.2, p * 2.3, '#4f2f1e');
  // Golden-caramel highlight bangs/crown
  px(ctx, -p * 1.8, headY - p * 1.3, p * 3.8, p * 1.3, '#c89154');
  px(ctx, p * 0.2, headY - p * 0.7, p * 2.0, p * 1.0, '#dfb074');
  // Front face-framing strand
  px(ctx, -p * 2.6, headY + p * 0.4, p * 1.5, p * 5.6, '#633c26');
  px(ctx, -p * 2.1, headY + p * 0.8, p * 0.8, p * 4.8, '#cf995a');

  // Expressive eye with delicate winged eyeliner!
  px(ctx, p * 0.5, headY + p * 2.0, p * 1.4, p * 0.45, '#17111a'); // upper lash/liner
  px(ctx, p * 0.8, headY + p * 2.3, p * 0.85, p * 0.85, '#2b1e1c'); // eye
  px(ctx, p * 1.1, headY + p * 2.4, p * 0.35, p * 0.35, '#ffffff'); // eye sparkle

  // Rosy lips
  if (happy) {
    px(ctx, p * 0.8, headY + p * 4.0, p * 1.4, p * 0.65, '#de6f8c');
  } else {
    px(ctx, p * 0.9, headY + p * 4.1, p * 1.1, p * 0.55, '#c97184');
  }

  // Shimmering teardrops when crying!
  if (crying) {
    for (let i = 0; i < 7; i++) {
      const cycle = (t * 1.6 + i * 0.24) % 1;
      const tx = p * 1.5 + Math.sin(i * 2.4) * p * 0.6 + cycle * p * 1.6;
      const ty = headY + p * 2.9 + cycle * p * 22.0;
      const ta = (1 - cycle) * 0.92;
      ctx.fillStyle = `rgba(145, 224, 255, ${ta})`;
      ctx.fillRect(Math.round(tx), Math.round(ty), Math.max(2, p * 0.7), Math.max(3, p * 1.4));
    }
  }

  ctx.restore();
  ctx.restore();
}

// Mini portrait icon inside the Sunset longing thought bubbles!
function drawMiniPortrait(ctx, cx, cy, isGirl, p) {
  ctx.save();
  ctx.translate(cx, cy);
  if (isGirl) {
    // Mini Derya (chestnut hair + caramel highlights)
    px(ctx, -p * 3.2, -p * 2.5, p * 6.4, p * 5.8, '#4f2f1e');
    px(ctx, -p * 2.2, -p * 2.3, p * 4.4, p * 1.4, '#d4a162');
    px(ctx, -p * 2.1, -p * 1.2, p * 4.2, p * 4.0, '#f8d8c6');
    px(ctx, -p * 1.2, p * 0.3, p * 0.7, p * 0.7, '#211618');
    px(ctx, p * 0.5, p * 0.3, p * 0.7, p * 0.7, '#211618');
    px(ctx, -p * 0.5, p * 1.6, p * 1.1, p * 0.5, '#de6f8c');
  } else {
    // Mini Boy (fluffy curly black hair + glasses)
    px(ctx, -p * 3.4, -p * 3.4, p * 6.8, p * 3.2, '#0e1018');
    px(ctx, -p * 2.2, -p * 3.0, p * 1.0, p * 0.8, '#2b3045');
    px(ctx, p * 0.8, -p * 2.8, p * 1.0, p * 0.8, '#2b3045');
    px(ctx, -p * 2.1, -p * 1.0, p * 4.2, p * 3.9, '#f3ceb8');
    // Glasses
    px(ctx, -p * 1.9, p * 0.1, p * 1.7, p * 1.1, '#12141c');
    px(ctx, p * 0.2, p * 0.1, p * 1.7, p * 1.1, '#12141c');
    px(ctx, -p * 0.2, p * 0.45, p * 0.4, p * 0.4, '#12141c');
  }
  ctx.restore();
}

function drawThoughtBubble(ctx, x, y, text, targetIsGirl, alpha, t, maxCanvasW = 1200) {
  if (alpha <= 0.02) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  const isCompact = maxCanvasW < 560;
  const floatY = Math.sin(t * 2.2 + (targetIsGirl ? 0 : 1.5)) * 4;
  const by = y + floatY;

  const w = isCompact ? 138 : 162;
  const h = isCompact ? 38 : 44;
  const rx = clamp(x - w / 2, 10, maxCanvasW - w - 10);
  const ry = by - h / 2;

  ctx.fillStyle = 'rgba(255, 240, 225, 0.72)';
  ctx.beginPath();
  ctx.arc(clamp(x, rx + 18, rx + w - 18), by + h / 2 + 12, 2.8, 0, Math.PI * 2);
  ctx.arc(clamp(x + (targetIsGirl ? -4 : 4), rx + 18, rx + w - 18), by + h / 2 + 5, 4, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(20, 11, 26, 0.82)';
  ctx.strokeStyle = 'rgba(255, 190, 175, 0.6)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(rx, ry, w, h, 14);
  ctx.fill();
  ctx.stroke();

  drawMiniPortrait(ctx, rx + (isCompact ? 20 : 24), by + 1, targetIsGirl, isCompact ? 2.1 : 2.5);

  ctx.font = isCompact ? '9.5px "JetBrains Mono", monospace' : '11px "JetBrains Mono", monospace';
  ctx.fillStyle = '#fff1e6';
  ctx.textAlign = 'left';
  ctx.fillText(text, rx + (isCompact ? 36 : 44), by + 3.5);
  ctx.fillStyle = '#ff78ac';
  ctx.fillText('♥', rx + w - 15, by - 4);

  ctx.restore();
}

// Warm Tight Embrace matching their real couple photo!
function drawHugCouple(ctx, x, y, scale, t) {
  ctx.save();
  ctx.translate(x, y);
  const p = 2.9 * scale;
  const sway = Math.sin(t * 2.2) * p * 0.5;
  const pulse = 1 + Math.sin(t * 3.4) * 0.06;

  // Radiant warm aura
  const grad = ctx.createRadialGradient(0, -p * 16, p * 3, 0, -p * 16, p * 32 * pulse);
  grad.addColorStop(0, 'rgba(255, 118, 168, 0.36)');
  grad.addColorStop(0.5, 'rgba(245, 201, 123, 0.16)');
  grad.addColorStop(1, 'rgba(255, 107, 157, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, -p * 16, p * 32 * pulse, 0, Math.PI * 2);
  ctx.fill();

  // Ground shadow
  ctx.fillStyle = 'rgba(0,0,0,0.42)';
  ctx.beginPath();
  ctx.ellipse(0, 0, p * 8.6, p * 1.9, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(sway, 0);

  // Boy (left, black outfit + curly hair + glasses)
  px(ctx, -p * 4.6, -p * 9.5, p * 2.0, p * 8.5, '#141724');
  px(ctx, -p * 2.0, -p * 9.5, p * 2.0, p * 8.5, '#1c2030');
  px(ctx, -p * 4.7, -p * 1.0, p * 2.4, p * 1.0, '#d7deed');
  px(ctx, -p * 2.1, -p * 1.0, p * 2.4, p * 1.0, '#d7deed');
  px(ctx, -p * 5.4, -p * 20.0, p * 6.6, p * 11.0, '#161924');

  // Girl (right, black dress + rose belt + long caramel-highlighted hair!)
  const hairWave = Math.sin(t * 2.8) * p * 0.6;
  px(ctx, p * 2.6 + hairWave * 0.4, -p * 23.6, p * 3.8, p * 13.0, '#4a2b1d');
  px(ctx, p * 3.5 + hairWave * 0.6, -p * 22.0, p * 1.2, p * 10.2, '#c89154');
  px(ctx, p * 4.6 + hairWave * 0.7, -p * 18.2, p * 1.0, p * 7.2, '#dfb074');

  px(ctx, p * 0.8, -p * 8.2, p * 1.6, p * 7.4, '#f0c9b4');
  px(ctx, p * 2.9, -p * 8.2, p * 1.6, p * 7.4, '#e3ba9f');
  px(ctx, p * 0.7, -p * 1.2, p * 2.1, p * 1.2, '#19141d');
  px(ctx, p * 2.8, -p * 1.2, p * 2.1, p * 1.2, '#19141d');
  px(ctx, -p * 0.4, -p * 19.0, p * 5.6, p * 6.6, '#1a1624');
  px(ctx, -p * 1.0, -p * 12.6, p * 6.8, p * 5.2, '#221c2e');
  px(ctx, -p * 0.4, -p * 13.0, p * 5.6, p * 0.85, '#c9688b');

  // Boy's head nestled affectionately toward her cheek (just like the photo!)
  px(ctx, -p * 3.8, -p * 26.6, p * 5.2, p * 5.4, '#f3ceb8');
  drawCurlyHair(ctx, -p * 1.6, -p * 25.4, p);
  // Glasses frame
  px(ctx, -p * 0.8, -p * 24.4, p * 2.4, p * 1.4, '#12141c');
  px(ctx, -p * 0.5, -p * 24.1, p * 1.8, p * 0.8, 'rgba(175, 215, 255, 0.38)');

  // Girl's head tilted sweetly against him
  px(ctx, p * 0.4, -p * 24.8, p * 4.8, p * 5.1, '#f8d8c6');
  px(ctx, p * 0.2, -p * 26.2, p * 5.8, p * 2.1, '#4f2f1e');
  px(ctx, p * 0.8, -p * 26.0, p * 3.6, p * 1.2, '#d4a162');
  // Sweet closed happy eye & smile
  px(ctx, p * 1.5, -p * 22.7, p * 1.3, p * 0.45, '#2b1e1c');
  px(ctx, p * 1.4, -p * 21.1, p * 1.4, p * 0.65, '#de6f8c');

  // Tightly wrapped embracing arms!
  px(ctx, -p * 1.4, -p * 17.5, p * 6.4, p * 1.9, '#232838'); // boy's arm around her
  px(ctx, -p * 4.0, -p * 16.0, p * 5.4, p * 1.6, '#2d263b'); // girl's arm around him
  px(ctx, -p * 4.6, -p * 16.1, p * 1.3, p * 1.3, '#f8d7c5'); // her hand resting on his back (like the photo!)

  // Rising glowing hearts
  ctx.font = `${Math.round(p * 4.6)}px "JetBrains Mono", monospace`;
  ctx.textAlign = 'center';
  for (let i = 0; i < 8; i++) {
    const k = (t * 0.42 + i / 8) % 1;
    const hx = Math.sin(t * 2.2 + i * 1.8) * p * 9.5;
    const hy = -p * 28 - k * p * 26;
    ctx.fillStyle = i % 2 === 0 ? `rgba(255, 107, 157, ${(1 - k) * 0.95})` : `rgba(245, 201, 123, ${(1 - k) * 0.9})`;
    ctx.fillText(i % 3 === 0 ? '✦' : '♥', hx, hy);
  }

  ctx.restore();
}

function drawPixelWord(ctx, word, cx, cy, pixelSize, t, primaryColor, secondaryColor, alpha = 1) {
  const charW = 5;
  const gap = 1.6;
  const totalCols = word.length * charW + (word.length - 1) * gap;
  const ox = cx - (totalCols * pixelSize) / 2;
  const oy = cy - (7 * pixelSize) / 2;

  ctx.save();
  ctx.globalAlpha *= alpha;
  for (let ci = 0; ci < word.length; ci++) {
    const grid = FONT_5X7[word[ci]];
    if (!grid) continue;
    for (let r = 0; r < grid.length; r++) {
      for (let c = 0; c < grid[r].length; c++) {
        if (grid[r][c] === '1') {
          const x = ox + (ci * (charW + gap) + c) * pixelSize;
          const y = oy + r * pixelSize;
          const shimmer = 0.72 + 0.28 * Math.sin(t * 3.5 + ci * 0.9 + r * 0.5 + c * 0.4);
          ctx.fillStyle = (r + c) % 3 === 0 ? secondaryColor : primaryColor;
          ctx.globalAlpha = alpha * shimmer;
          ctx.fillRect(x, y, pixelSize * 0.82, pixelSize * 0.82);
        }
      }
    }
  }
  ctx.restore();
}

// ── Main Scene Renderer Class ──────────────────────────────────────────────
class StoryRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.bouquet = createRoseData();
    this.bouquetSprite = this.bakeRoseSprites();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        this.bouquetSprite = this.bakeRoseSprites();
      });
    }
    this.stars = createStarfield(160);
    this.rain = createRaindrops(120);
    this.petals = createPetals(50);
    this.fireworks = [];

    this.resize();
  }

  // Pre-render the ultra-detailed painterly florist bouquet into 7 crisp 5x Hi-DPI animated layers!
  // Unmistakably looks like a luxury flower bouquet at 1x AND crisp "DERYA SENİ SEVİYORUM" on every petal at 3.2x!
  bakeRoseSprites() {
    const minX = -155;
    const maxX = 155;
    const minY = -175;
    const maxY = 170;
    const w = maxX - minX;
    const h = maxY - minY;
    const res = 5;

    const makeCanvas = (drawFn) => {
      const off = document.createElement('canvas');
      off.width = Math.round(w * res);
      off.height = Math.round(h * res);
      const octx = off.getContext('2d');
      octx.scale(res, res);
      octx.translate(-minX, -minY);
      drawFn(octx);
      return off;
    };

    // 1. Back pleated luxury florist paper (creamy pearl-lavender & gold trim!)
    const backWrap = makeCanvas((octx) => {
      const sheets = [
        { pts: [[0, 62], [-126, -78], [-82, -162], [-12, -138], [0, 62]], c1: '#e6ddd8', c2: '#b8a8ad' },
        { pts: [[0, 62], [126, -78], [82, -162], [12, -138], [0, 62]],   c1: '#efe7e2', c2: '#c4b4b9' },
        { pts: [[0, 62], [-78, -148], [0, -168], [78, -148], [0, 62]],   c1: '#f7f0eb', c2: '#cfbfc5' },
      ];
      for (const sh of sheets) {
        const g = octx.createLinearGradient(0, -165, 0, 62);
        g.addColorStop(0, sh.c1);
        g.addColorStop(1, sh.c2);
        octx.fillStyle = g;
        octx.beginPath();
        sh.pts.forEach(([px, py], i) => (i === 0 ? octx.moveTo(px, py) : octx.lineTo(px, py)));
        octx.closePath();
        octx.fill();
        octx.strokeStyle = 'rgba(245, 201, 123, 0.78)';
        octx.lineWidth = 1.2;
        octx.stroke();
      }
      // Subtle watermark calligraphy on the back paper
      octx.fillStyle = 'rgba(135, 86, 108, 0.25)';
      octx.font = '600 3.0px "JetBrains Mono", monospace';
      octx.textAlign = 'center';
      octx.fillText('DERYA SENİ SEVİYORUM', -54, -132);
      octx.fillText('DERYA SENİ SEVİYORUM', 54, -132);
    });

    // 2. Emerald green stems & lush veined rose leaves
    const greenery = makeCanvas((octx) => {
      // Stems converging neatly through waist and showing below wrapper cone
      for (const f of this.bouquet.flowers) {
        const sg = octx.createLinearGradient(f.x, f.y, 0, 152);
        sg.addColorStop(0, '#5ad68e');
        sg.addColorStop(0.6, '#2d8f59');
        sg.addColorStop(1, '#1b5c38');
        octx.strokeStyle = sg;
        octx.lineWidth = 3.2;
        octx.lineCap = 'round';
        octx.beginPath();
        octx.moveTo(f.x, f.y + 12);
        octx.quadraticCurveTo(f.x * 0.22, 58, -f.x * 0.14, 150);
        octx.stroke();
      }
      // 8 sculpted pointed emerald leaves fanning out around the bouquet
      const leafSpecs = [
        [-92, -38, -0.95, 1.0], [-104, -64, -1.2, 0.92], [-78, -118, -0.68, 0.88], [-38, -142, -0.25, 0.82],
        [92, -38, 0.95, 1.0],   [104, -64, 1.2, 0.92],   [78, -118, 0.68, 0.88],   [38, -142, 0.25, 0.82],
      ];
      for (const [lx, ly, ang, sc] of leafSpecs) {
        octx.save();
        octx.translate(lx, ly);
        octx.rotate(ang);
        octx.scale(sc, sc);
        const lg = octx.createLinearGradient(0, 18, 0, -28);
        lg.addColorStop(0, '#1e6b40');
        lg.addColorStop(0.55, '#3bb873');
        lg.addColorStop(1, '#7ff0ae');
        octx.fillStyle = lg;
        octx.beginPath();
        octx.moveTo(0, 18);
        octx.bezierCurveTo(-16, 4, -12, -18, 0, -28);
        octx.bezierCurveTo(12, -18, 16, 4, 0, 18);
        octx.fill();
        // Central leaf vein
        octx.strokeStyle = 'rgba(200, 255, 224, 0.55)';
        octx.lineWidth = 0.8;
        octx.beginPath();
        octx.moveTo(0, 16);
        octx.lineTo(0, -24);
        octx.stroke();
        octx.restore();
      }
    });

    // 3. Three staggered bloom layers of sculpted roses & tulips + white cipso baby's breath!
    const drawFlowerGroup = (ringIdx, includeCipso = false) => makeCanvas((octx) => {
      for (const f of this.bouquet.flowers) {
        if (f.ring !== ringIdx) continue;
        if (f.type === 'rose') drawSculptedRose(octx, f.x, f.y, f.s, f.tilt, f.pal);
        else drawSculptedTulip(octx, f.x, f.y, f.s, f.tilt, f.pal);
      }
      if (includeCipso) {
        const spots = [
          [-78, -98], [-44, -112], [0, -122], [44, -112], [78, -98],
          [-82, -62], [-42, -72], [42, -72], [82, -62], [-18, -42], [18, -42],
        ];
        for (const [bx, by] of spots) {
          for (let d = 0; d < 6; d++) {
            const a = (d / 6) * Math.PI * 2 + bx;
            const r = 3.5 + (d % 2) * 4.5;
            octx.fillStyle = d % 2 === 0 ? '#ffffff' : '#ffeef5';
            octx.beginPath();
            octx.arc(bx + Math.cos(a) * r, by + Math.sin(a) * r, 2.2, 0, Math.PI * 2);
            octx.fill();
          }
        }
      }
    });

    const wave3 = drawFlowerGroup(2, true);
    const wave2 = drawFlowerGroup(1, false);
    const wave1 = drawFlowerGroup(0, false);

    // 4. Front V-fold luxury florist wrapper cone (overlapping cream-rose sheets with gold border!)
    const frontWrap = makeCanvas((octx) => {
      // Left diagonal wrap wing
      const lg = octx.createLinearGradient(-105, -24, 24, 130);
      lg.addColorStop(0, '#f5ebe6');
      lg.addColorStop(0.55, '#d9c4cb');
      lg.addColorStop(1, '#a88f9a');
      octx.fillStyle = lg;
      octx.beginPath();
      octx.moveTo(-104, -22);
      octx.lineTo(18, 42);
      octx.lineTo(14, 128);
      octx.lineTo(-18, 128);
      octx.closePath();
      octx.fill();
      octx.strokeStyle = 'rgba(245, 201, 123, 0.85)';
      octx.lineWidth = 1.3;
      octx.stroke();

      // Right overlapping diagonal wrap wing
      const rg = octx.createLinearGradient(105, -24, -22, 130);
      rg.addColorStop(0, '#fff7f2');
      rg.addColorStop(0.55, '#e8d5db');
      rg.addColorStop(1, '#ba9fab');
      octx.fillStyle = rg;
      octx.beginPath();
      octx.moveTo(104, -22);
      octx.lineTo(-20, 46);
      octx.lineTo(-14, 128);
      octx.lineTo(18, 128);
      octx.closePath();
      octx.fill();
      octx.strokeStyle = 'rgba(245, 201, 123, 0.9)';
      octx.lineWidth = 1.3;
      octx.stroke();

      // Elegant calligraphy printed on the florist wrap!
      octx.fillStyle = 'rgba(130, 52, 84, 0.72)';
      octx.font = '600 4.2px "JetBrains Mono", monospace';
      octx.textAlign = 'center';
      octx.fillText('DERYA SENİ SEVİYORUM', 0, 102);
    });

    // 5. Lush glossy satin pink ribbon bow + flowing tails at waist (y = 66)
    const bow = makeCanvas((octx) => {
      // Flowing ribbon tails
      for (const side of [-1, 1]) {
        const tg = octx.createLinearGradient(0, 68, side * 34, 130);
        tg.addColorStop(0, '#d92667');
        tg.addColorStop(0.5, '#ff6ea3');
        tg.addColorStop(1, '#ffb5d1');
        octx.strokeStyle = tg;
        octx.lineWidth = 7.5;
        octx.lineCap = 'round';
        octx.beginPath();
        octx.moveTo(side * 4, 68);
        octx.bezierCurveTo(side * 12, 92, side * 28, 104, side * 34, 128);
        octx.stroke();
      }
      // Left & right satin bow loops
      for (const side of [-1, 1]) {
        const bg = octx.createRadialGradient(side * 20, 62, 2, side * 22, 66, 26);
        bg.addColorStop(0, '#ffd4e6');
        bg.addColorStop(0.45, '#ff5c99');
        bg.addColorStop(1, '#b81852');
        octx.fillStyle = bg;
        octx.beginPath();
        octx.moveTo(0, 66);
        octx.bezierCurveTo(side * 22, 44, side * 46, 52, side * 42, 68);
        octx.bezierCurveTo(side * 38, 84, side * 16, 80, 0, 66);
        octx.fill();
        octx.strokeStyle = 'rgba(255, 232, 242, 0.55)';
        octx.lineWidth = 0.8;
        octx.stroke();
      }
      // Waist wrap band + center satin knot
      octx.fillStyle = '#e0286b';
      octx.fillRect(-16, 61, 32, 9);
      const kg = octx.createRadialGradient(-2, 64, 1, 0, 66, 9);
      kg.addColorStop(0, '#ffe0ed');
      kg.addColorStop(0.55, '#ff4d8d');
      kg.addColorStop(1, '#a61248');
      octx.fillStyle = kg;
      octx.beginPath();
      octx.arc(0, 66, 8.2, 0, Math.PI * 2);
      octx.fill();
    });

    return { layers: { backWrap, greenery, wave3, wave2, wave1, frontWrap, bow }, minX, minY, w, h };
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  triggerCelebrationBurst() {
    const colors = ['#ff6b9d', '#ffd166', '#ff9ec0', '#b892ff', '#7be3f6', '#ffffff'];
    for (let b = 0; b < 5; b++) {
      const bx = this.width * (0.2 + b * 0.15);
      const by = this.height * (0.22 + (b % 2) * 0.12);
      for (let i = 0; i < 24; i++) {
        const ang = (i / 24) * Math.PI * 2 + hash(b * 40 + i) * 0.25;
        const spd = 45 + hash(b * 91 + i) * 120;
        this.fireworks.push({
          x: bx,
          y: by,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          life: 1,
          decay: 0.28 + hash(i * 19 + b) * 0.25,
          color: colors[(i + b) % colors.length],
          glyph: i % 3 === 0 ? '♥' : i % 2 === 0 ? '✦' : '✿',
        });
      }
    }
  }

  render(state, dt) {
    const { ctx, width: W, height: H } = this;
    const t = state.time;

    ctx.clearRect(0, 0, W, H);

    if (state.mode === 'ending-yes') {
      this.drawHugEnding(ctx, W, H, t, state.sceneTime, dt);
    } else if (state.mode === 'ending-no') {
      this.drawSadEnding(ctx, W, H, t, state.sceneTime);
    } else if (state.scene === 0) {
      this.drawFiveDaysScene(ctx, W, H, t, state.sceneTime);
    } else if (state.scene === 1) {
      this.drawSeparationScene(ctx, W, H, t, state.sceneTime);
    } else if (state.scene === 2) {
      this.drawSunsetScene(ctx, W, H, t, state.sceneTime);
    } else {
      this.drawZoomJourney(ctx, W, H, t, state.sceneTime, state.zoom);
    }
  }

  // ── SCENE 0: Beş Gün ve Sonsuz İzler (Birlikte büyüdüler, 5 günlük unutulmaz buluşma) ─
  drawFiveDaysScene(ctx, W, H, t, st) {
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#140c24');
    grad.addColorStop(0.5, '#2b1636');
    grad.addColorStop(0.82, '#3d1f3a');
    grad.addColorStop(1, '#100816');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    const isMobile = W < 640;
    const groundY = isMobile ? H * 0.80 : H * 0.76;

    // Warm nostalgic twilight stars
    ctx.font = '11px "JetBrains Mono", monospace';
    for (let i = 0; i < 95; i++) {
      const s = this.stars[i];
      const tw = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * 2.1 + s.twinkle));
      ctx.fillStyle = `rgba(255, 236, 214, ${tw * 0.7})`;
      ctx.fillText(s.glyph, s.x * W, s.y * H * 0.65);
    }

    // Soft golden memory glow behind the couple
    const glow = ctx.createRadialGradient(W * 0.5, groundY - 70, 14, W * 0.5, groundY - 70, Math.min(W, H) * 0.42);
    glow.addColorStop(0, 'rgba(245, 201, 123, 0.24)');
    glow.addColorStop(0.5, 'rgba(255, 118, 168, 0.12)');
    glow.addColorStop(1, 'rgba(255, 118, 168, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    // Floating warm street lights in the distance (evening city walk memory)
    for (let l = 0; l < 6; l++) {
      const lx = W * (0.14 + l * 0.145);
      const ly = groundY - 96;
      const lg = ctx.createRadialGradient(lx, ly, 2, lx, ly, 46);
      lg.addColorStop(0, 'rgba(255, 224, 155, 0.36)');
      lg.addColorStop(1, 'rgba(255, 224, 155, 0)');
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.arc(lx, ly, 46, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 224, 170, 0.22)';
      ctx.fillRect(lx - 1, ly, 2, 96);
    }

    // Ground promenade
    ctx.fillStyle = 'rgba(245, 201, 123, 0.32)';
    ctx.fillRect(0, groundY, W, 1.5);

    // Subtle 5-day memory timeline badge floating gracefully above them
    const dayIdx = Math.min(5, Math.floor(st / 1.4) + 1);
    const badgeAlpha = smoothstep(0.3, 1.2, st);
    if (badgeAlpha > 0.01) {
      ctx.save();
      ctx.globalAlpha = badgeAlpha;
      ctx.textAlign = 'center';
      ctx.font = '500 11px "JetBrains Mono", monospace';
      ctx.fillStyle = 'rgba(255, 224, 166, 0.88)';
      const dots = Array.from({ length: 5 }, (_, i) => (i < dayIdx ? '♥' : '·')).join('  ');
      ctx.fillText(`5 GÜN · UNUTULMAYACAK ANILAR   [ ${dots} ]`, W * 0.5, groundY - 142);
      ctx.restore();
    }

    // Boy and Girl walking close & smiling together during those unforgettable 5 days
    const charScale = isMobile ? clamp(W / 370, 0.92, 1.18) : clamp(Math.min(W, H) / 600, 0.92, 1.38);
    const walkIn = smoothstep(0.0, 2.2, st);
    const boyX = lerp(W * 0.25, W * (isMobile ? 0.39 : 0.45), walkIn);
    const girlX = lerp(W * 0.75, W * (isMobile ? 0.61 : 0.55), walkIn);
    const walking = st < 2.15;

    drawBoy(ctx, boyX, groundY, charScale, t, { facing: 1, walking, happy: true });
    drawGirl(ctx, girlX, groundY, charScale, t, { facing: -1, walking, happy: true });

    // Warm rising hearts & staggered speech bubbles (zero overlap even on narrow mobile screens!)
    if (st > 2.0) {
      const mA = smoothstep(2.0, 2.8, st);
      this.drawSpeechPill(ctx, boyX - (isMobile ? 10 : 42), groundY - 128 * charScale, 'Keşke zaman dursa...', '#ffd98e', mA);
      if (st > 2.7) {
        this.drawSpeechPill(ctx, girlX + (isMobile ? 10 : 36), groundY - 92 * charScale, 'Bu 5 günü hiç unutmayacağım ♥', '#ffb5d2', smoothstep(2.7, 3.4, st));
      }
      ctx.save();
      ctx.textAlign = 'center';
      ctx.font = '14px "JetBrains Mono", monospace';
      for (let i = 0; i < 6; i++) {
        const k = (t * 0.35 + i / 6) % 1;
        const hx = W * 0.5 + Math.sin(t * 2 + i * 1.6) * 28;
        const hy = groundY - 68 * charScale - k * 56;
        ctx.fillStyle = `rgba(255, 130, 175, ${(1 - k) * mA * 0.85})`;
        ctx.fillText(i % 2 === 0 ? '♥' : '✦', hx, hy);
      }
      ctx.restore();
    }

    // Gentle floating golden petals
    ctx.globalAlpha = 0.5;
    ctx.font = '12px "JetBrains Mono", monospace';
    for (const p of this.petals) {
      const pxPos = ((p.x + t * p.vx + Math.sin(t + p.phase) * 0.02 + 10) % 1) * W;
      const pyPos = ((p.y + t * p.vy * 0.8) % 1) * H;
      ctx.fillStyle = p.color;
      ctx.fillText(p.glyph, pxPos, pyPos);
    }
    ctx.globalAlpha = 1;
  }

  // ── SCENE 0: Ayrılık ─────────────────────────────────────────────────────
  drawSeparationScene(ctx, W, H, t, st) {
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#050814');
    grad.addColorStop(0.58, '#0c1428');
    grad.addColorStop(1, '#070a12');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    const isMobile = W < 640;
    const groundY = isMobile ? H * 0.80 : H * 0.76;

    // Lonely moon
    ctx.fillStyle = 'rgba(180, 204, 240, 0.14)';
    ctx.beginPath();
    ctx.arc(W * 0.80, H * 0.34, Math.min(W, H) * 0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(215, 228, 250, 0.78)';
    ctx.beginPath();
    ctx.arc(W * 0.80, H * 0.34, Math.min(W, H) * 0.038, 0, Math.PI * 2);
    ctx.fill();

    // Streetlamp glow near Derya
    const lampX = W * (isMobile ? 0.12 : 0.20);
    const lampGlow = ctx.createRadialGradient(lampX, groundY - 150, 6, lampX, groundY - 80, 220);
    lampGlow.addColorStop(0, 'rgba(185, 212, 255, 0.18)');
    lampGlow.addColorStop(1, 'rgba(185, 212, 255, 0)');
    ctx.fillStyle = lampGlow;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = 'rgba(130, 150, 185, 0.38)';
    ctx.fillRect(lampX - 2, groundY - 168, 4, 168);
    ctx.fillRect(lampX - 2, groundY - 168, 28, 3);
    ctx.fillStyle = 'rgba(220, 236, 255, 0.85)';
    ctx.fillRect(lampX + 20, groundY - 165, 10, 4);

    // Rainy wet ground
    ctx.fillStyle = 'rgba(90, 120, 170, 0.25)';
    ctx.fillRect(0, groundY, W, 1.5);
    ctx.font = '11px "JetBrains Mono", monospace';
    for (let i = 0; i < 42; i++) {
      const rx = hash(i * 19.1) * W;
      const ry = groundY + 10 + hash(i * 33.7) * (H - groundY - 24);
      const wave = Math.sin(t * 2 + i) * 0.5 + 0.5;
      ctx.fillStyle = `rgba(120, 160, 215, ${0.08 + wave * 0.14})`;
      ctx.fillText(i % 2 === 0 ? '~~~' : '· ·', rx, ry);
    }

    // Slanted rain
    ctx.strokeStyle = 'rgba(145, 185, 235, 0.32)';
    ctx.lineWidth = 1;
    for (const d of this.rain) {
      const ry = ((d.y + t * d.speed) % 1) * groundY;
      const rx = ((d.x - t * d.speed * 0.12 + 10) % 1) * W;
      ctx.beginPath();
      ctx.globalAlpha = d.alpha;
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 3, ry + d.len);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    const charScale = isMobile ? clamp(W / 380, 0.88, 1.15) : clamp(Math.min(W, H) / 620, 0.9, 1.4);

    // Derya crying deeply
    const girlX = W * (isMobile ? 0.24 : 0.30);
    drawGirl(ctx, girlX, groundY, charScale, t, { facing: 1, crying: true, sad: true });

    for (let r = 0; r < 3; r++) {
      const k = (t * 0.8 + r / 3) % 1;
      ctx.strokeStyle = `rgba(145, 224, 255, ${(1 - k) * 0.42})`;
      ctx.beginPath();
      ctx.ellipse(girlX + 12, groundY + 4, 4 + k * 28, 1.5 + k * 6, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Boy walks sadly away, pausing once to glance back over his shoulder
    const walkCycle = clamp(st / 8.5, 0, 1);
    let walkProgress;
    let isWalking = true;
    let lookBack = false;
    if (walkCycle < 0.38) {
      walkProgress = (walkCycle / 0.38) * 0.42;
    } else if (walkCycle < 0.56) {
      walkProgress = 0.42;
      isWalking = false;
      lookBack = true;
    } else {
      walkProgress = 0.42 + ((walkCycle - 0.56) / 0.44) * 0.58;
    }
    const boyX = lerp(W * 0.41, W * 0.84, walkProgress);
    const boyAlpha = walkProgress > 0.85 ? lerp(1, 0.38, (walkProgress - 0.85) / 0.15) : 1;

    for (let f = 0; f < 6; f++) {
      const fx = lerp(W * 0.41, boyX - 18, f / 6);
      ctx.fillStyle = `rgba(140, 165, 210, ${(f / 6) * 0.25})`;
      ctx.fillRect(fx, groundY + 2, 7, 2);
    }

    drawBoy(ctx, boyX, groundY, charScale, t, {
      facing: 1,
      walking: isWalking,
      sad: true,
      lookBack,
      alpha: boyAlpha,
    });

    // 1 yıl 13 gün passing counter + whispered self-deception lies floating in the rain
    const totalDays = Math.min(378, Math.floor(st * 62) + 1);
    const timeLabel = totalDays >= 378
      ? '1 yıl 13 gün'
      : totalDays >= 365
      ? `1 yıl ${totalDays - 365} gün`
      : `${Math.max(1, Math.floor(totalDays / 30))}. ay`;
    ctx.save();
    ctx.textAlign = 'center';
    ctx.font = '500 11px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(170, 198, 240, 0.78)';
    ctx.fillText(`geçen zaman · ${timeLabel} / 1 yıl 13 gün`, W * 0.5, groundY - 142);
    ctx.restore();

    if (st > 1.2) {
      this.drawSpeechPill(ctx, girlX + (isMobile ? 16 : 4), groundY - 122 * charScale, 'İyiyim... unuttum zaten.', 'rgba(155, 195, 245, 0.75)', smoothstep(1.2, 2.0, st) * 0.88);
    }
    if (st > 2.2) {
      this.drawSpeechPill(ctx, boyX, groundY - 90 * charScale, 'Özlemiyorum ki...', 'rgba(155, 195, 245, 0.75)', smoothstep(2.2, 3.0, st) * boyAlpha * 0.88);
    }
  }

  // ── SCENE 1: Gün Batımı ve Karşılıklı Özlem ──────────────────────────────
  drawSunsetScene(ctx, W, H, t, st) {
    const isMobile = W < 640;
    const horizonY = isMobile ? H * 0.62 : H * 0.57;
    const groundY = isMobile ? H * 0.80 : H * 0.76;

    // Warm sunset sky
    const sky = ctx.createLinearGradient(0, 0, 0, horizonY);
    sky.addColorStop(0, '#130b24');
    sky.addColorStop(0.32, '#3b153c');
    sky.addColorStop(0.64, '#9e3545');
    sky.addColorStop(0.88, '#e8784a');
    sky.addColorStop(1, '#ffd082');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, horizonY);

    // Twilight stars
    ctx.font = '10px "JetBrains Mono", monospace';
    for (let i = 0; i < 45; i++) {
      const s = this.stars[i];
      const sy = s.y * horizonY * 0.48;
      const a = (0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2 + s.twinkle))) * (1 - sy / (horizonY * 0.52));
      ctx.fillStyle = `rgba(255, 240, 225, ${a})`;
      ctx.fillText(s.glyph, s.x * W, sy);
    }

    // Setting sun
    const sunR = Math.min(W, H) * 0.125;
    const sunX = W * 0.5;
    const sunY = horizonY - sunR * 0.18;
    const sunHalo = ctx.createRadialGradient(sunX, sunY, sunR * 0.3, sunX, sunY, sunR * 3.1);
    sunHalo.addColorStop(0, 'rgba(255, 220, 145, 0.58)');
    sunHalo.addColorStop(0.4, 'rgba(255, 118, 92, 0.22)');
    sunHalo.addColorStop(1, 'rgba(255, 118, 92, 0)');
    ctx.fillStyle = sunHalo;
    ctx.fillRect(0, 0, W, horizonY + 80);

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W, horizonY);
    ctx.clip();
    const sunGrad = ctx.createLinearGradient(0, sunY - sunR, 0, horizonY);
    sunGrad.addColorStop(0, '#fff5cc');
    sunGrad.addColorStop(0.55, '#ffb76b');
    sunGrad.addColorStop(1, '#ff6a5b');
    ctx.fillStyle = sunGrad;
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(158, 53, 69, 0.22)';
    for (let sl = 0; sl < 7; sl++) {
      const sy = sunY + sl * (sunR * 0.14);
      ctx.fillRect(sunX - sunR, sy, sunR * 2, 2 + sl * 0.45);
    }
    ctx.restore();

    // Sea + ASCII golden reflections
    const sea = ctx.createLinearGradient(0, horizonY, 0, groundY);
    sea.addColorStop(0, '#61233c');
    sea.addColorStop(0.45, '#2b132b');
    sea.addColorStop(1, '#120a18');
    ctx.fillStyle = sea;
    ctx.fillRect(0, horizonY, W, groundY - horizonY);

    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    for (let row = 0; row < 12; row++) {
      const k = row / 11;
      const ry = lerp(horizonY + 8, groundY - 6, k);
      const spread = lerp(sunR * 1.45, sunR * 0.35, k);
      const shimmer = Math.sin(t * 2.8 + row * 1.3) * 14;
      ctx.fillStyle = `rgba(255, 206, 132, ${0.58 - k * 0.4})`;
      ctx.fillText('═'.repeat(Math.max(3, Math.round(spread / 7))), sunX + shimmer * (0.4 + k), ry);
    }
    ctx.textAlign = 'left';

    // Coastal pier
    const pier = ctx.createLinearGradient(0, groundY, 0, H);
    pier.addColorStop(0, '#160d1c');
    pier.addColorStop(1, '#07050c');
    ctx.fillStyle = pier;
    ctx.fillRect(0, groundY, W, H - groundY);
    ctx.fillStyle = 'rgba(255, 178, 122, 0.38)';
    ctx.fillRect(0, groundY, W, 1.5);

    const charScale = isMobile ? clamp(W / 380, 0.88, 1.15) : clamp(Math.min(W, H) / 620, 0.88, 1.35);

    // Phase 1 (0..1.0s): watching sunset -> Phase 2 (1.0s+): turn toward each other & step slightly closer with longing!
    const noticed = st > 0.9;
    const stepT = smoothstep(1.1, 3.0, st);
    const longingAlpha = smoothstep(1.0, 2.2, st);

    const girlX = lerp(W * 0.20, W * (isMobile ? 0.25 : 0.29), stepT);
    const boyX = lerp(W * 0.80, W * (isMobile ? 0.75 : 0.71), stepT);

    drawGirl(ctx, girlX, groundY, charScale, t, {
      facing: 1,
      walking: st > 1.1 && st < 2.8,
      reaching: st > 2.6,
      sad: !noticed,
    });

    drawBoy(ctx, boyX, groundY, charScale, t, {
      facing: noticed ? -1 : 1,
      walking: st > 1.1 && st < 2.8,
      reaching: st > 2.6,
      sad: !noticed,
      lookBack: !noticed && st > 0.45,
    });

    // Clear mutual longing + unspoken anger after 9 months apart!
    if (longingAlpha > 0.01) {
      const bubbleYGirl = groundY - (isMobile ? 142 : 122) * charScale;
      const bubbleYBoy = groundY - (isMobile ? 102 : 122) * charScale;
      const girlText = st < 3.4 ? 'Çok kırıldım...' : 'Hâlâ özlüyorum...';
      const boyText = st < 3.8 ? 'Öfkeliydim...' : 'Konuşamıyorum...';
      drawThoughtBubble(ctx, girlX + 12, bubbleYGirl, girlText, false, longingAlpha, t, W);
      drawThoughtBubble(ctx, boyX - 12, bubbleYBoy, boyText, true, smoothstep(1.5, 2.7, st), t, W);

      // Luminous glowing heart-spark arc connecting their hearts across the sunset
      ctx.save();
      ctx.textAlign = 'center';
      ctx.font = '16px "JetBrains Mono", monospace';
      for (let i = 0; i < 20; i++) {
        const k = (t * 0.22 + i / 20) % 1;
        const pxPos = lerp(girlX + 30, boyX - 30, k);
        const arc = Math.sin(k * Math.PI) * 58;
        const pyPos = groundY - 56 - arc + Math.sin(t * 3 + i) * 5;
        const a = Math.sin(k * Math.PI) * longingAlpha * 0.95;
        ctx.fillStyle = i % 3 === 0 ? `rgba(255, 118, 172, ${a})` : `rgba(255, 234, 172, ${a})`;
        ctx.fillText(i % 3 === 0 ? '♥' : '✦', pxPos, pyPos);
      }

      // Soft pulsing mutual heartbeat glow right over the setting sun between them
      const pulse = 0.72 + 0.28 * Math.sin(t * 3.0);
      ctx.fillStyle = `rgba(255, 130, 175, ${longingAlpha * pulse * 0.9})`;
      ctx.font = '20px "JetBrains Mono", monospace';
      ctx.fillText('♥', W * 0.5, groundY - 118);
      ctx.restore();
    }
  }

  // ── SCENE 2: Continuous Multi-Dimension Zoom Journey ─────────────────────
  drawZoomJourney(ctx, W, H, t, st, zoom) {
    const cx = W * 0.5;
    const cy = H * 0.52;

    const dimMix = smoothstep(4.3, 6.2, zoom);
    const envMix = smoothstep(10.0, 11.8, zoom);

    const bg = ctx.createRadialGradient(cx, cy, 20, cx, cy, Math.max(W, H) * 0.78);
    if (dimMix < 0.5) {
      bg.addColorStop(0, '#140c1f');
      bg.addColorStop(0.55, '#090914');
      bg.addColorStop(1, '#04050a');
    } else {
      bg.addColorStop(0, '#2a1545');
      bg.addColorStop(0.45, '#151233');
      bg.addColorStop(0.8, '#0b132b');
      bg.addColorStop(1, '#060712');
    }
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Layer A: Bouquet made entirely of "DERYA" micro-pixels (zoom 1.0 -> 5.4)
    const bouquetAlpha = 1 - smoothstep(4.2, 5.5, zoom);
    if (bouquetAlpha > 0.01) {
      this.drawBouquetLayer(ctx, W, H, cx, cy, t, st, zoom, bouquetAlpha);
    }

    // Portal warp between Bouquet and Happy Dimension
    const warpIn = smoothstep(3.9, 4.9, zoom);
    const warpOut = 1 - smoothstep(5.2, 6.6, zoom);
    const warpIntensity = warpIn * warpOut;
    if (warpIntensity > 0.01) {
      this.drawDimensionWarp(ctx, W, H, cx, cy, t, zoom, warpIntensity);
    }

    // Layer B: Mutlu Boyut (zoom 4.9 -> 11.5)
    const happyIn = smoothstep(4.9, 6.2, zoom);
    const happyOut = 1 - smoothstep(10.6, 11.9, zoom);
    const happyAlpha = happyIn * happyOut;
    if (happyAlpha > 0.01) {
      this.drawHappyDimensionLayer(ctx, W, H, cx, cy, t, zoom, happyAlpha);
    }

    // Layer C: Golden Envelope Portal preview
    if (envMix > 0.01) {
      this.drawEnvelopePortalPreview(ctx, W, H, cx, cy, t, envMix);
    }
  }

  drawBouquetLayer(ctx, W, H, cx, cy, t, st, zoom, layerAlpha) {
    ctx.save();
    ctx.globalAlpha = layerAlpha;

    // Fast-forward entrance smoothly if user zooms in early
    const bt = zoom > 1.25 ? Math.max(st, 4.2) : st;
    const isMobile = W < 640;

    // Deep starry night sky
    ctx.font = '10px "JetBrains Mono", monospace';
    for (let i = 0; i < 65; i++) {
      const s = this.stars[i];
      const a = 0.14 + 0.36 * (0.5 + 0.5 * Math.sin(t * 2 + s.twinkle));
      ctx.fillStyle = i % 3 === 0 ? `rgba(255, 224, 165, ${a * layerAlpha})` : `rgba(255, 195, 220, ${a * layerAlpha})`;
      ctx.fillText(s.glyph, s.x * W, s.y * H);
    }

    // Custom couple fades in below once the bouquet finishes its grand reveal
    const couplePresence = smoothstep(2.1, 3.3, bt) * (1 - smoothstep(1.15, 2.15, zoom));
    if (couplePresence > 0.01) {
      const groundY = isMobile ? H * 0.82 : H * 0.80;
      const charScale = isMobile ? clamp(W / 420, 0.78, 1.02) : clamp(Math.min(W, H) / 640, 0.85, 1.24);
      const offset = (zoom - 1) * 150;

      ctx.fillStyle = `rgba(255, 150, 190, ${0.18 * couplePresence})`;
      ctx.fillRect(W * 0.08, groundY, W * 0.84, 1);

      drawBoy(ctx, W * (isMobile ? 0.16 : 0.20) - offset, groundY, charScale, t, {
        facing: 1, holdingBouquet: true, alpha: couplePresence,
      });

      drawGirl(ctx, W * (isMobile ? 0.84 : 0.80) + offset, groundY, charScale, t, {
        facing: -1, happy: true, alpha: couplePresence,
      });
    }

    const heartY = -64;
    const pullProg = smoothstep(0.0, 2.9, bt);
    const introCamScale = lerp(2.15, 1.0, 1 - Math.pow(1 - pullProg, 2.5));
    const baseFit = isMobile ? clamp(W / 375, 0.70, 0.98) : clamp(Math.min(W, H) / 485, 0.76, 1.30);
    const zoomScale = baseFit * introCamScale * Math.pow(zoom, 1.48);

    const focusY = lerp(heartY, lerp(-4, heartY, smoothstep(1.0, 2.3, zoom)), pullProg);
    const anchorY = lerp(cy, lerp(isMobile ? H * 0.52 : H * 0.48, cy, smoothstep(1.0, 2.3, zoom)), pullProg);
    const gentleSway = Math.sin(t * 1.4) * 0.022 * (1 - smoothstep(2.0, 3.8, zoom));

    ctx.save();
    ctx.translate(cx, anchorY);
    ctx.rotate(gentleSway);
    ctx.scale(zoomScale, zoomScale);
    ctx.translate(0, -focusY);

    // Warm radiant golden-rose glow behind the bouquet
    const haloPulse = 1 + Math.sin(t * 2.5) * 0.06;
    const haloMix = smoothstep(0.1, 2.0, bt);
    const aura = ctx.createRadialGradient(0, -56, 10, 0, -56, 175 * haloMix * haloPulse);
    aura.addColorStop(0, `rgba(255, 224, 150, ${0.38 * haloMix})`);
    aura.addColorStop(0.38, `rgba(255, 102, 156, ${0.24 * haloMix})`);
    aura.addColorStop(1, 'rgba(255, 102, 156, 0)');
    ctx.globalAlpha = layerAlpha;
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, -56, 175 * haloMix * haloPulse, 0, Math.PI * 2);
    ctx.fill();

    // Swirling 3D cosmic sparkles converging into the bouquet during 0.0s -> 2.4s!
    const swirlFade = 1 - smoothstep(1.6, 2.8, bt);
    if (swirlFade > 0.01 && zoom < 1.8) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (const s of this.bouquet.sparkles) {
        const p = clamp((bt - s.delay) / 1.5, 0, 1);
        if (p <= 0.001) continue;
        const ease = 1 - Math.pow(1 - p, 2.6);
        const ang = s.ang + (1 - ease) * 3.8 * s.dir;
        const r = lerp(s.rad, 0, ease);
        const sx = lerp(Math.cos(ang) * r, s.tx, ease);
        const sy = lerp(s.y0, s.ty, ease);
        ctx.globalAlpha = layerAlpha * swirlFade * Math.sin(p * Math.PI) * 0.9;
        ctx.fillStyle = s.col;
        ctx.beginPath();
        ctx.arc(sx, sy, s.size * (1 - ease * 0.4), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    const sp = this.bouquetSprite;
    const L = sp.layers;
    const easeOutBack = (x) => {
      const c1 = 1.70158;
      const c3 = c1 + 1;
      return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
    };

    const drawStage = (img, startT, endT, pivX, pivY, startScale = 0.16, startSpin = 0) => {
      const prog = clamp((bt - startT) / (endT - startT), 0, 1);
      if (prog <= 0.001) return 0;
      const eased = easeOutBack(prog);
      const sc = lerp(startScale, 1.0, eased);
      const spin = lerp(startSpin, 0, clamp(prog * 1.15, 0, 1));
      ctx.save();
      ctx.globalAlpha = layerAlpha * smoothstep(0, 0.28, prog);
      ctx.translate(pivX, pivY);
      ctx.rotate(spin);
      ctx.scale(sc, sc);
      ctx.translate(-pivX, -pivY);
      ctx.drawImage(img, sp.minX, sp.minY, sp.w, sp.h);
      ctx.restore();
      return prog;
    };

    // 1. Pleated luxury pearl-gold back florist paper unfolds cleanly (0.35s -> 1.35s)
    drawStage(L.backWrap, 0.35, 1.35, 0, 60, 0.14, -0.14);

    // 2. Emerald stems & veined leaves surge upward from base (0.15s -> 1.25s)
    const stemProg = clamp((bt - 0.15) / 1.1, 0, 1);
    if (stemProg > 0.001) {
      const easedStem = 1 - Math.pow(1 - stemProg, 2.4);
      const clipTop = lerp(155, -165, easedStem);
      ctx.save();
      ctx.globalAlpha = layerAlpha * smoothstep(0, 0.25, stemProg);
      ctx.beginPath();
      ctx.rect(sp.minX, clipTop, sp.w, sp.minY + sp.h - clipTop);
      ctx.clip();
      ctx.drawImage(L.greenery, sp.minX, sp.minY, sp.w, sp.h);
      ctx.restore();
    }

    // 3. Three staggered waves of unmistakable sculpted roses & tulips + white cipso blooming open!
    drawStage(L.wave3, 1.45, 2.40, 0, -96, 0.14, 0.16);
    drawStage(L.wave2, 1.05, 2.00, 0, -78, 0.16, -0.14);
    drawStage(L.wave1, 0.65, 1.60, 0, -64, 0.18, 0.12);

    // 4. Front overlapping V-fold cream-rose wrapper closes smoothly (1.40s -> 2.30s)
    drawStage(L.frontWrap, 1.40, 2.30, 0, 98, 0.18, 0.08);

    // 5. Satin pink ribbon bow ties itself at the waist with a golden shockwave pulse! (2.00s -> 2.90s)
    const bowProg = drawStage(L.bow, 2.00, 2.90, 0, 66, 0.08, -0.22);
    if (bowProg > 0.05 && bowProg < 0.98) {
      const ringR = lerp(8, 138, bowProg);
      ctx.save();
      ctx.strokeStyle = `rgba(255, 224, 150, ${(1 - bowProg) * 0.78})`;
      ctx.lineWidth = 2.4 * (1 - bowProg) + 0.5;
      ctx.beginPath();
      ctx.arc(0, 66, ringR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 6. Floating golden-pink sparkles & tiny drifting "DERYA ♥" around the living bouquet
    const sparkleAlpha = smoothstep(0.9, 2.2, bt);
    if (sparkleAlpha > 0.01) {
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '4px "JetBrains Mono", monospace';
      for (let i = 0; i < 20; i++) {
        const k = (t * 0.22 + hash(i * 19.7)) % 1;
        const sx = (hash(i * 41.7) - 0.5) * 205 + Math.sin(t * 2 + i) * 6;
        const sy = -30 - k * 130;
        const tw = Math.sin(k * Math.PI);
        ctx.globalAlpha = layerAlpha * sparkleAlpha * tw * 0.85;
        ctx.fillStyle = i % 2 === 0 ? '#ffe5a3' : '#ffd1e3';
        ctx.fillText(i % 3 === 0 ? '♥' : '✦', sx, sy);
      }
    }

    // 7. Zooming into the hero rose heart (1.9x -> 4.3x): crisp "DERYA" + "♥ SENİ SEVİYORUM ♥"!
    const portalGlow = smoothstep(1.85, 3.1, zoom);
    if (portalGlow > 0.02) {
      const g = ctx.createRadialGradient(0, heartY, 2, 0, heartY, 29);
      g.addColorStop(0, `rgba(14, 5, 18, ${0.86 * portalGlow})`);
      g.addColorStop(0.65, `rgba(255, 107, 157, ${0.28 * portalGlow})`);
      g.addColorStop(1, 'rgba(255, 107, 157, 0)');
      ctx.globalAlpha = layerAlpha;
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, heartY, 29, 0, Math.PI * 2);
      ctx.fill();

      for (const dp of this.bouquet.deryaPortalPixels) {
        const pulse = 0.78 + 0.22 * Math.sin(t * 4.2 + dp.phase);
        ctx.globalAlpha = layerAlpha * portalGlow * pulse;
        ctx.fillStyle = 'rgba(255, 90, 140, 0.72)';
        ctx.fillRect(dp.x - 0.82, dp.y - 0.82, 1.64, 1.64);
        ctx.fillStyle = '#fff6d6';
        ctx.fillRect(dp.x - 0.48, dp.y - 0.48, 0.96, 0.96);
      }

      if (portalGlow > 0.4) {
        const subA = layerAlpha * smoothstep(0.4, 0.88, portalGlow);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.globalAlpha = subA * 0.88;
        ctx.fillStyle = '#070812';
        ctx.fillRect(-38, heartY + 6.8, 76, 5.4);
        ctx.globalAlpha = subA * 0.98;
        ctx.fillStyle = '#ffe5a3';
        ctx.font = '600 3.0px "JetBrains Mono", monospace';
        ctx.fillText('♥ SENİ SEVİYORUM ♥', 0, heartY + 9.5);

        ctx.globalAlpha = subA * 0.8;
        ctx.fillStyle = '#070812';
        ctx.fillRect(-38, heartY + 13.0, 76, 4.4);
        ctx.globalAlpha = subA * 0.92;
        ctx.fillStyle = '#ffd1e3';
        ctx.font = '2.4px "JetBrains Mono", monospace';
        ctx.fillText('✦ kalbine doğru daha da yakınlaştır ✦', 0, heartY + 15.2);
      }
    }

    ctx.restore();

    // Floating falling petals in screen space
    ctx.font = '12px "JetBrains Mono", monospace';
    ctx.globalAlpha = layerAlpha * 0.5;
    for (const p of this.petals) {
      const pxPos = ((p.x + t * p.vx + Math.sin(t + p.phase) * 0.02 + 10) % 1) * W;
      const pyPos = ((p.y + t * p.vy) % 1) * H;
      ctx.fillStyle = p.color;
      ctx.fillText(p.glyph, pxPos, pyPos);
    }

    ctx.restore();
  }

  drawDimensionWarp(ctx, W, H, cx, cy, t, zoom, intensity) {
    ctx.save();
    ctx.globalAlpha = intensity;

    const ringR = Math.min(W, H) * (0.14 + (zoom - 3.9) * 0.22);
    const ring = ctx.createRadialGradient(cx, cy, ringR * 0.2, cx, cy, ringR * 1.5);
    ring.addColorStop(0, 'rgba(255, 240, 210, 0.55)');
    ring.addColorStop(0.45, 'rgba(255, 107, 157, 0.35)');
    ring.addColorStop(0.75, 'rgba(130, 110, 255, 0.25)');
    ring.addColorStop(1, 'rgba(130, 110, 255, 0)');
    ctx.fillStyle = ring;
    ctx.beginPath();
    ctx.arc(cx, cy, ringR * 1.5, 0, Math.PI * 2);
    ctx.fill();

    const maxR = Math.hypot(W, H) * 0.65;
    for (let i = 0; i < 90; i++) {
      const s = this.stars[i];
      const travel = (s.rad + t * 0.65 + (zoom - 3.9) * 0.5) % 1;
      const r1 = travel * maxR;
      const r2 = Math.min(maxR, r1 + 22 + travel * 65);
      ctx.strokeStyle = i % 3 === 0 ? '#ffd6a5' : i % 2 === 0 ? '#ff8ec4' : '#9be8ff';
      ctx.lineWidth = 1 + travel * 1.8;
      ctx.globalAlpha = intensity * Math.sin(travel * Math.PI) * 0.85;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(s.ang) * r1, cy + Math.sin(s.ang) * r1);
      ctx.lineTo(cx + Math.cos(s.ang) * r2, cy + Math.sin(s.ang) * r2);
      ctx.stroke();
    }

    ctx.restore();
  }

  drawHappyDimensionLayer(ctx, W, H, cx, cy, t, zoom, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;

    const innerZoom = 0.82 + smoothstep(4.9, 6.6, zoom) * 0.18 + Math.max(0, zoom - 7.8) * 0.32;
    const focusShiftY = Math.max(0, zoom - 7.8) * 18;

    ctx.translate(cx, cy + focusShiftY);
    ctx.scale(innerZoom, innerZoom);
    ctx.translate(-cx, -cy);

    // Aurora ribbons
    for (let b = 0; b < 3; b++) {
      ctx.save();
      ctx.beginPath();
      const baseY = H * (0.18 + b * 0.09);
      ctx.moveTo(0, baseY);
      for (let x = 0; x <= W; x += 28) {
        const y = baseY + Math.sin(x * 0.006 + t * 0.9 + b * 2.1) * 32 + Math.cos(x * 0.012 - t * 0.6) * 14;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W, baseY + 120);
      ctx.lineTo(0, baseY + 120);
      ctx.closePath();
      const ag = ctx.createLinearGradient(0, baseY - 30, 0, baseY + 110);
      if (b === 0) {
        ag.addColorStop(0, 'rgba(123, 227, 246, 0.18)');
        ag.addColorStop(1, 'rgba(123, 227, 246, 0)');
      } else if (b === 1) {
        ag.addColorStop(0, 'rgba(255, 118, 178, 0.22)');
        ag.addColorStop(1, 'rgba(255, 118, 178, 0)');
      } else {
        ag.addColorStop(0, 'rgba(245, 201, 123, 0.16)');
        ag.addColorStop(1, 'rgba(245, 201, 123, 0)');
      }
      ctx.fillStyle = ag;
      ctx.fill();
      ctx.restore();
    }

    // Stars
    ctx.font = '11px "JetBrains Mono", monospace';
    for (const s of this.stars) {
      const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 2.4 + s.twinkle));
      ctx.fillStyle = `rgba(255, 245, 255, ${tw * 0.78})`;
      ctx.fillText(s.glyph, s.x * W, s.y * H * 0.66);
    }

    // Glowing moon
    const moonX = W * 0.77;
    const moonY = H * 0.22;
    const moonGlow = ctx.createRadialGradient(moonX, moonY, 10, moonX, moonY, 130);
    moonGlow.addColorStop(0, 'rgba(255, 244, 214, 0.65)');
    moonGlow.addColorStop(0.45, 'rgba(255, 176, 210, 0.18)');
    moonGlow.addColorStop(1, 'rgba(255, 176, 210, 0)');
    ctx.fillStyle = moonGlow;
    ctx.beginPath();
    ctx.arc(moonX, moonY, 130, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff8e3';
    ctx.beginPath();
    ctx.arc(moonX, moonY, 26, 0, Math.PI * 2);
    ctx.fill();

    // Floating warm lanterns
    for (let l = 0; l < 18; l++) {
      const lx = ((hash(l * 41.3) + Math.sin(t * 0.3 + l) * 0.02 + 1) % 1) * W;
      const ly = (1 - ((hash(l * 79.1) + t * 0.028) % 1)) * H * 0.74;
      const lr = 3 + hash(l * 13.7) * 4;
      const lg = ctx.createRadialGradient(lx, ly, 1, lx, ly, lr * 4.5);
      lg.addColorStop(0, 'rgba(255, 230, 155, 0.95)');
      lg.addColorStop(0.45, 'rgba(255, 155, 95, 0.32)');
      lg.addColorStop(1, 'rgba(255, 155, 95, 0)');
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.arc(lx, ly, lr * 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff4cc';
      ctx.fillRect(lx - lr * 0.5, ly - lr * 0.7, lr, lr * 1.4);
    }

    // Starlit meadow hill
    const hillY = H * 0.73;
    const hillGrad = ctx.createLinearGradient(0, hillY - 35, 0, H);
    hillGrad.addColorStop(0, '#271747');
    hillGrad.addColorStop(0.5, '#150d2b');
    hillGrad.addColorStop(1, '#080514');
    ctx.fillStyle = hillGrad;
    ctx.beginPath();
    ctx.moveTo(0, H);
    ctx.lineTo(0, hillY + 26);
    ctx.quadraticCurveTo(W * 0.5, hillY - 46, W, hillY + 26);
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Meadow ASCII flowers
    ctx.font = '12px "JetBrains Mono", monospace';
    const fColors = ['#ff80b5', '#ffd166', '#b892ff', '#7be3f6', '#ffb3d1'];
    for (let f = 0; f < 36; f++) {
      const fk = f / 35;
      const fx = fk * W;
      const arcY = hillY + 26 - Math.sin(fk * Math.PI) * 38;
      const fy = arcY + 8 + hash(f * 37.3) * 44;
      ctx.fillStyle = fColors[f % fColors.length];
      ctx.fillText(f % 2 === 0 ? '✿' : '❀', fx, fy);
    }

    // Our custom couple HAPPY together holding hands!
    const coupleGroundY = hillY - 6;
    const charScale = clamp(Math.min(W, H) / 600, 0.92, 1.4);
    const sway = Math.sin(t * 2.2) * 3;

    drawBoy(ctx, cx - 26 * charScale + sway, coupleGroundY, charScale, t, { facing: 1, happy: true });
    drawGirl(ctx, cx + 26 * charScale - sway, coupleGroundY, charScale, t, { facing: -1, happy: true });

    // Glowing heart spark between their joined hands
    const handY = coupleGroundY - 34 * charScale;
    const handGlow = ctx.createRadialGradient(cx, handY, 2, cx, handY, 28);
    handGlow.addColorStop(0, 'rgba(255, 224, 150, 0.85)');
    handGlow.addColorStop(0.5, 'rgba(255, 118, 178, 0.35)');
    handGlow.addColorStop(1, 'rgba(255, 118, 178, 0)');
    ctx.fillStyle = handGlow;
    ctx.beginPath();
    ctx.arc(cx, handY, 28, 0, Math.PI * 2);
    ctx.fill();

    // Envelope portal beacon above them
    const beaconY = coupleGroundY - 104 * charScale;
    const beaconPulse = 1 + Math.sin(t * 3.4) * 0.14;
    const beaconGrad = ctx.createRadialGradient(cx, beaconY, 4, cx, beaconY, 48 * beaconPulse);
    beaconGrad.addColorStop(0, 'rgba(255, 232, 165, 0.9)');
    beaconGrad.addColorStop(0.45, 'rgba(255, 107, 157, 0.35)');
    beaconGrad.addColorStop(1, 'rgba(255, 107, 157, 0)');
    ctx.fillStyle = beaconGrad;
    ctx.beginPath();
    ctx.arc(cx, beaconY, 48 * beaconPulse, 0, Math.PI * 2);
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#fff5d6';
    ctx.font = `${Math.round(18 * beaconPulse)}px "JetBrains Mono", monospace`;
    ctx.fillText('✉', cx, beaconY + 6);

    ctx.fillStyle = 'rgba(255, 224, 180, 0.9)';
    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.fillText('✦ daha da yakınlaştır ✦', cx, beaconY - 26);

    ctx.font = '12px "JetBrains Mono", monospace';
    for (const p of this.petals) {
      const pxPos = ((p.x + t * p.vx * 1.4 + Math.sin(t * 1.3 + p.phase) * 0.03 + 10) % 1) * W;
      const pyPos = ((p.y + t * p.vy * 0.9) % 1) * H;
      ctx.fillStyle = p.color;
      ctx.fillText(p.glyph, pxPos, pyPos);
    }

    ctx.restore();
  }

  drawEnvelopePortalPreview(ctx, W, H, cx, cy, t, envMix) {
    ctx.save();
    ctx.globalAlpha = envMix;
    const glow = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.min(W, H) * 0.45);
    glow.addColorStop(0, 'rgba(245, 201, 123, 0.32)');
    glow.addColorStop(0.5, 'rgba(255, 107, 157, 0.14)');
    glow.addColorStop(1, 'rgba(5, 6, 11, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    ctx.font = '12px "JetBrains Mono", monospace';
    for (let i = 0; i < 42; i++) {
      const ang = (i / 42) * Math.PI * 2 + t * 0.7;
      const r = lerp(240, 110, envMix) + Math.sin(t * 2.5 + i) * 18;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(245, 201, 123, 0.75)' : 'rgba(255, 130, 175, 0.75)';
      ctx.fillText(i % 3 === 0 ? '♥' : '✦', cx + Math.cos(ang) * r, cy + Math.sin(ang) * r * 0.68);
    }
    ctx.restore();
  }

  // ── ENDING A (EVET): Koşup birbirine sarılırlar! ─────────────────────────
  drawHugEnding(ctx, W, H, t, st, dt) {
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#180d2e');
    grad.addColorStop(0.55, '#2b143b');
    grad.addColorStop(1, '#0d0818');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    ctx.font = '11px "JetBrains Mono", monospace';
    for (const s of this.stars) {
      const tw = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * 2.8 + s.twinkle));
      ctx.fillStyle = `rgba(255, 240, 245, ${tw * 0.8})`;
      ctx.fillText(s.glyph, s.x * W, s.y * H * 0.72);
    }

    const isMobile = W < 640;
    const pxSize = clamp(Math.floor(W / (isMobile ? 54 : 68)), 4, 9);
    drawPixelWord(ctx, 'DERYA ♥', W * 0.5, H * (isMobile ? 0.23 : 0.24), pxSize, t, '#ffd98e', '#ff85b3', smoothstep(0.6, 2.0, st));

    const groundY = isMobile ? H * 0.67 : H * 0.70;
    ctx.fillStyle = 'rgba(255, 150, 190, 0.28)';
    ctx.fillRect(0, groundY, W, 1.5);
    ctx.font = '13px "JetBrains Mono", monospace';
    const colors = ['#ff6b9d', '#ffd166', '#c58cff', '#ff9ec0', '#7be3f6'];
    for (let i = 0; i < 40; i++) {
      const fx = (i / 39) * W;
      const fy = groundY + 12 + hash(i * 29.3) * 32;
      ctx.fillStyle = colors[i % colors.length];
      ctx.fillText(i % 2 === 0 ? '✿' : '❀', fx, fy);
    }

    const charScale = clamp(Math.min(W, H) / 560, 0.98, 1.48);
    const runT = clamp(st / 1.5, 0, 1);

    if (runT < 1) {
      const ease = 1 - Math.pow(1 - runT, 2);
      const boyX = lerp(W * 0.24, W * 0.5 - 16, ease);
      const girlX = lerp(W * 0.76, W * 0.5 + 16, ease);
      drawBoy(ctx, boyX, groundY, charScale, t, { facing: 1, walking: true, happy: true });
      drawGirl(ctx, girlX, groundY, charScale, t, { facing: -1, walking: true, happy: true });
    } else {
      drawHugCouple(ctx, W * 0.5, groundY, charScale, t);
    }

    if (st > 1.45 && Math.random() < dt * 1.4) {
      this.triggerCelebrationBurst();
    }
    ctx.textAlign = 'center';
    for (let i = this.fireworks.length - 1; i >= 0; i--) {
      const fw = this.fireworks[i];
      fw.x += fw.vx * dt;
      fw.y += fw.vy * dt;
      fw.vy += 32 * dt;
      fw.life -= fw.decay * dt;
      if (fw.life <= 0) {
        this.fireworks.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = clamp(fw.life, 0, 1);
      ctx.fillStyle = fw.color;
      ctx.font = '14px "JetBrains Mono", monospace';
      ctx.fillText(fw.glyph, fw.x, fw.y);
    }
    ctx.globalAlpha = 1;
    ctx.textAlign = 'left';

    ctx.globalAlpha = 0.65;
    ctx.font = '12px "JetBrains Mono", monospace';
    for (const p of this.petals) {
      const pxPos = ((p.x + t * p.vx + Math.sin(t + p.phase) * 0.02 + 10) % 1) * W;
      const pyPos = ((p.y + t * p.vy) % 1) * H;
      ctx.fillStyle = p.color;
      ctx.fillText(p.glyph, pxPos, pyPos);
    }
    ctx.globalAlpha = 1;
  }

  // ── ENDING B (HAYIR x10): Erkek peşinden koşup sıkıca sarılır, bırakmaz ve ruh eşi olduğunu söyler! ─
  drawSadEnding(ctx, W, H, t, st) {
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#140c29');
    grad.addColorStop(0.55, '#2b1338');
    grad.addColorStop(1, '#0d0718');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Warm twinkling stars
    ctx.font = '11px "JetBrains Mono", monospace';
    for (const s of this.stars) {
      const tw = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * 2.6 + s.twinkle));
      ctx.fillStyle = `rgba(255, 236, 244, ${tw * 0.78})`;
      ctx.fillText(s.glyph, s.x * W, s.y * H * 0.7);
    }

    const isMobile = W < 640;
    const groundY = isMobile ? H * 0.66 : H * 0.70;
    ctx.fillStyle = 'rgba(255, 145, 190, 0.28)';
    ctx.fillRect(0, groundY, W, 1.5);

    // Subtle glowing flowers along ground
    ctx.font = '12px "JetBrains Mono", monospace';
    const fColors = ['#ff6b9d', '#ffd166', '#c58cff', '#ff9ec0'];
    for (let i = 0; i < 32; i++) {
      const fx = (i / 31) * W;
      const fy = groundY + 12 + hash(i * 29.3) * 28;
      ctx.fillStyle = fColors[i % fColors.length];
      ctx.fillText(i % 2 === 0 ? '✿' : '❀', fx, fy);
    }

    const charScale = clamp(Math.min(W, H) / 560, 0.96, 1.44);
    const catchTime = 1.65;

    if (st < catchTime) {
      // Beat 1: Girl stubbornly walks a few steps left, Boy sprints fast after her to catch & hug her!
      const girlWalkT = clamp(st / catchTime, 0, 1);
      const girlX = lerp(W * 0.46, W * 0.42, girlWalkT);

      const sprintT = clamp(Math.max(0, st - 0.18) / (catchTime - 0.18), 0, 1);
      const easeSprint = 1 - Math.pow(1 - sprintT, 2.2);
      const boyX = lerp(W * 0.78, girlX + 18, easeSprint);

      drawGirl(ctx, girlX, groundY, charScale, t, {
        facing: -1,
        walking: true,
      });

      drawBoy(ctx, boyX, groundY, charScale, t * 1.65, {
        facing: -1,
        walking: true,
        reaching: sprintT > 0.55,
      });

      // Playful sprint speech bubbles
      this.drawSpeechPill(ctx, girlX - 6, groundY - 110 * charScale, 'Hayır dedim işte!', '#ffb3cb', 0.95);
      if (st > 0.35) {
        this.drawSpeechPill(ctx, boyX + 8, groundY - 116 * charScale, 'Nereye?! Bırakmam!', '#ffd98e', 0.95);
      }
    } else {
      // Beat 2: Caught her! Tight affectionate unbreakable hug — refuses to let go!
      const hugT = st - catchTime;
      const hugX = lerp(W * 0.43, W * 0.5, smoothstep(0, 0.9, hugT));
      const squeezeWiggle = Math.sin(t * 5.2) * Math.max(0.5, 2.8 - hugT * 0.4);

      // Glowing pixel "DERYA ♥" rising in the sky above them
      const pxSize = clamp(Math.floor(W / 68), 4, 9);
      drawPixelWord(ctx, 'DERYA ♥', W * 0.5, H * 0.20, pxSize, t, '#ffd98e', '#ff85b3', smoothstep(0.3, 1.4, hugT));

      drawHugCouple(ctx, hugX + squeezeWiggle, groundY, charScale * 1.04, t);

      // Boy's heartfelt soulmate speech bubble right above the tight embrace!
      const bubbleAlpha = smoothstep(0.15, 0.7, hugT);
      this.drawSpeechPill(
        ctx,
        hugX,
        groundY - 122 * charScale,
        'Bırakmam... Sen benim ruh eşimsin Derya ♥',
        '#ffe5a3',
        bubbleAlpha
      );

      // After a moment, Derya melts with a cute reply!
      if (hugT > 1.7) {
        const meltAlpha = smoothstep(1.7, 2.4, hugT);
        this.drawSpeechPill(
          ctx,
          hugX + 54 * charScale,
          groundY - 88 * charScale,
          'Offf tamam... ♥',
          '#ffb5d2',
          meltAlpha
        );
      }
    }

    // Floating warm petals
    ctx.globalAlpha = 0.62;
    ctx.font = '12px "JetBrains Mono", monospace';
    for (const p of this.petals) {
      const pxPos = ((p.x + t * p.vx + Math.sin(t + p.phase) * 0.02 + 10) % 1) * W;
      const pyPos = ((p.y + t * p.vy) % 1) * H;
      ctx.fillStyle = p.color;
      ctx.fillText(p.glyph, pxPos, pyPos);
    }
    ctx.globalAlpha = 1;
  }

  drawSpeechPill(ctx, cx, cy, text, accentColor, alpha = 1) {
    if (alpha <= 0.02) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    const isCompact = this.width < 560;
    ctx.font = isCompact ? '500 10.5px "JetBrains Mono", monospace' : '500 12px "JetBrains Mono", monospace';
    const textW = ctx.measureText(text).width;
    const padX = isCompact ? 10 : 14;
    const w = Math.min(this.width - 20, textW + padX * 2);
    const h = isCompact ? 26 : 30;
    const x = clamp(cx - w / 2, 10, this.width - w - 10);
    const y = cy - h / 2;

    ctx.fillStyle = 'rgba(16, 10, 26, 0.88)';
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#fff8f2';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x + w / 2, y + h / 2 + 0.5);
    ctx.restore();
  }
}
