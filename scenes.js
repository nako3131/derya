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

// ── Sculpted Florist Tulip Bouquet Made Entirely of "DERYA" Micro-Pixels ───
function createBouquetData() {
  // Ordered back-to-front so painter's algorithm gives real 3D florist bouquet depth!
  const items = [];

  const palettes = [
    { hi: '#ffb3cf', mid: '#ff528e', lo: '#9e1948' }, // rich pink tulip
    { hi: '#ff96a8', mid: '#e8294b', lo: '#7d0d24' }, // velvety crimson tulip
    { hi: '#ffe5a3', mid: '#f7b34d', lo: '#9e5714' }, // warm golden tulip
    { hi: '#e6c9ff', mid: '#b77dff', lo: '#5e2c9e' }, // soft lavender tulip
    { hi: '#ffc6b5', mid: '#ff7059', lo: '#9c2c1c' }, // coral peach tulip
    { hi: '#ffffff', mid: '#fce8f0', lo: '#b894a6' }, // creamy ivory tulip
  ];

  // 1. BACK FAN WRAPPING PAPER (tall florist origami paper collar behind flowers)
  // Left & right flared sheets
  for (let row = 0; row < 38; row++) {
    const k = row / 37;
    const y = lerp(-154, 48, k);
    const halfW = lerp(128, 38, Math.pow(k, 0.85));
    // Scalloped upper paper corners (real bouquet paper silhouette!)
    const cols = Math.max(8, Math.round(halfW / 5.4));
    for (let c = 0; c <= cols; c++) {
      const ck = (c / cols) * 2 - 1; // -1..1
      const x = ck * halfW;
      // Dip slightly in the top-center between left and right paper folds
      const topNotch = k < 0.18 ? Math.cos(ck * Math.PI * 0.9) * 14 * (1 - k / 0.18) : 0;
      const py = y + topNotch;
      const edgeDist = 1 - Math.abs(ck);
      const isTrim = edgeDist < 0.09 || row < 2;
      const foldShade = Math.sin(ck * 6.5) * 0.5 + 0.5;
      const color = isTrim
        ? '#c7d6eb'
        : foldShade > 0.55
        ? '#586d8f'
        : '#3c4c69';
      items.push({
        x,
        y: py,
        color,
        size: 3.3,
        rot: ck * 0.18,
        layer: 'backWrap',
        phase: hash(row * 43 + c * 7) * 6.28,
        text: 'DERYA',
      });
    }
  }

  // 2. CURVED GREEN TULIP LEAVES flaring gracefully from the bouquet sides
  const leafAngles = [-1.05, -0.78, -0.52, 0.52, 0.78, 1.05];
  for (let li = 0; li < leafAngles.length; li++) {
    const baseAng = leafAngles[li];
    const dir = baseAng < 0 ? -1 : 1;
    const len = 95 + (li % 2) * 22;
    for (let s = 0; s < 24; s++) {
      const sk = s / 23;
      const width = Math.sin(sk * Math.PI) * 14;
      const cx = dir * (16 + sk * len * Math.abs(Math.sin(baseAng)));
      const cy = 22 - sk * len * Math.cos(baseAng * 0.65) + sk * sk * 22;
      const across = Math.max(1, Math.round(width / 3.4));
      for (let w = -across; w <= across; w++) {
        const wk = across === 0 ? 0 : w / across;
        const lx = cx + wk * width * 0.45;
        const ly = cy + wk * width * 0.35;
        const col = Math.abs(wk) < 0.35 ? '#66db98' : sk > 0.65 ? '#48bd7b' : '#2a7d50';
        items.push({
          x: lx,
          y: ly,
          color: col,
          size: 3.1,
          rot: baseAng * 0.4,
          layer: 'leaf',
          phase: hash(li * 88 + s * 11 + w) * 6.28,
          text: 'DERYA',
        });
      }
    }
  }

  // 3. GREEN STEMS converging smoothly through the waist (visible above & poking below cone)
  const flowers = [
    // Back row (higher)
    { x: -72, y: -116, s: 0.92, p: 3, tilt: -0.28 },
    { x: -34, y: -130, s: 0.96, p: 0, tilt: -0.14 },
    { x: 0,   y: -138, s: 1.02, p: 1, tilt: 0.0 },
    { x: 35,  y: -130, s: 0.96, p: 2, tilt: 0.14 },
    { x: 72,  y: -116, s: 0.92, p: 4, tilt: 0.28 },
    // Middle row
    { x: -94, y: -82,  s: 0.90, p: 0, tilt: -0.38 },
    { x: -54, y: -90,  s: 1.00, p: 5, tilt: -0.20 },
    { x: -18, y: -96,  s: 1.05, p: 2, tilt: -0.06 },
    { x: 20,  y: -96,  s: 1.05, p: 0, tilt: 0.07 },
    { x: 56,  y: -90,  s: 1.00, p: 3, tilt: 0.20 },
    { x: 94,  y: -82,  s: 0.90, p: 1, tilt: 0.38 },
    // Front lush row + centerpiece heart tulip
    { x: -64, y: -52,  s: 0.98, p: 4, tilt: -0.24 },
    { x: -28, y: -58,  s: 1.04, p: 1, tilt: -0.10 },
    { x: 28,  y: -58,  s: 1.04, p: 5, tilt: 0.10 },
    { x: 64,  y: -52,  s: 0.98, p: 2, tilt: 0.24 },
    { x: 0,   y: -64,  s: 1.15, p: 0, tilt: 0.0 }, // hero center tulip
  ];

  for (let i = 0; i < flowers.length; i++) {
    const f = flowers[i];
    // Stem runs from flower cup base down through waist (0, 62) to bottom tips (f.x * -0.18, 146)
    const steps = 26;
    for (let s = 0; s <= steps; s++) {
      const k = s / steps;
      const sx = k < 0.72
        ? lerp(f.x, f.x * 0.08, k / 0.72)
        : lerp(f.x * 0.08, -f.x * 0.16, (k - 0.72) / 0.28);
      const sy = lerp(f.y + 18, 146, k);
      items.push({
        x: sx,
        y: sy,
        color: k > 0.75 ? '#358c5b' : '#49b879',
        size: 3.0,
        rot: f.tilt * 0.4,
        layer: 'stem',
        phase: hash(i * 61 + s) * 6.28,
        text: 'DERYA',
      });
    }
  }

  // 4. SCULPTED 3-PETAL TULIP CUPS split into 3 bloom waves (inner -> mid -> outer) for animated blooming!
  for (let i = 0; i < flowers.length; i++) {
    const f = flowers[i];
    const pal = palettes[f.p];
    const cosT = Math.cos(f.tilt);
    const sinT = Math.sin(f.tilt);
    // Wave 0: hero & inner front tulips; Wave 1: middle tulips; Wave 2: outer & top crown tulips
    const distFromHeart = Math.hypot(f.x, f.y + 68);
    const bloomLayer = distFromHeart < 42 ? 'petalWave1' : distFromHeart < 76 ? 'petalWave2' : 'petalWave3';

    // Draw 3 overlapping tulip petals per flower: left lobe, right lobe, center crown petal
    const lobes = [
      { ox: -10, oy: 1, rx: 13, ry: 21, ang: -0.26, shade: 0.72 },
      { ox: 10,  oy: 1, rx: 13, ry: 21, ang: 0.26,  shade: 0.78 },
      { ox: 0,   oy: -3, rx: 14, ry: 23, ang: 0.0,   shade: 1.0 },
    ];

    for (let li = 0; li < lobes.length; li++) {
      const lb = lobes[li];
      const rows = 9;
      for (let r = 0; r < rows; r++) {
        const rk = r / (rows - 1); // 0 = top rim, 1 = cup base
        // Tulip cup narrows at tip and rounds softly at bottom
        const profile = Math.sin(Math.pow(rk, 0.75) * Math.PI);
        const halfRowW = lb.rx * profile * f.s;
        const count = Math.max(1, Math.round(halfRowW / 3.2));
        for (let c = -count; c <= count; c++) {
          const ck = count === 0 ? 0 : c / count;
          const localX = lb.ox * f.s + ck * halfRowW;
          const localY = lb.oy * f.s + (rk - 0.5) * 2 * lb.ry * f.s;
          // Rotate by flower tilt
          const rx = f.x + localX * cosT - localY * sinT;
          const ry = f.y + localX * sinT + localY * cosT;

          // Rich directional petal shading (bright luminous tips, deep cup base)
          let col;
          if (rk < 0.28 && lb.shade > 0.85) col = pal.hi;
          else if (rk < 0.62) col = lb.shade > 0.85 ? pal.mid : (rk < 0.35 ? pal.hi : pal.mid);
          else col = pal.lo;

          items.push({
            x: rx,
            y: ry,
            color: col,
            size: 3.1 * f.s,
            rot: f.tilt + lb.ang * 0.35,
            layer: bloomLayer,
            phase: hash(i * 193 + li * 47 + r * 13 + c) * 6.28,
            text: 'DERYA',
          });
        }
      }
    }
  }

  // 5. DELICATE WHITE BABY'S BREATH (cipso) clusters tucked between tulips
  const cipsoSpots = [
    [-76, -98], [-44, -108], [-12, -114], [22, -114], [52, -106], [78, -96],
    [-82, -64], [-42, -72], [0, -82], [44, -72], [82, -64], [-14, -44], [16, -44],
  ];
  for (let i = 0; i < cipsoSpots.length; i++) {
    const [bx, by] = cipsoSpots[i];
    for (let d = 0; d < 5; d++) {
      const ang = (d / 5) * Math.PI * 2 + i;
      const rad = 4 + (d % 2) * 5;
      items.push({
        x: bx + Math.cos(ang) * rad,
        y: by + Math.sin(ang) * rad,
        color: d % 2 === 0 ? '#ffffff' : '#ffe8f2',
        size: 2.6,
        rot: 0,
        layer: 'cipso',
        phase: hash(i * 31 + d) * 6.28,
        text: 'DERYA',
      });
    }
  }

  // 6. FRONT FOLDED FLORIST WRAP CONE (crisp V-fold overlapping layers)
  for (let row = 0; row < 34; row++) {
    const k = row / 33; // 0 = collar rim, 1 = bottom waist/cone
    const y = lerp(-24, 126, k);
    const halfW = lerp(104, 19, Math.pow(k, 0.92));
    const cols = Math.max(6, Math.round(halfW / 4.8));
    for (let c = 0; c <= cols; c++) {
      const ck = (c / cols) * 2 - 1; // -1..1
      // V-shaped overlapping neckline at top of front paper!
      const vCut = (1 - Math.abs(ck)) * 32 * (1 - k * 0.85);
      const py = y + vCut;
      if (py > 128) continue;
      const x = ck * halfW;

      const isRim = row < 2 || Math.abs(Math.abs(ck) - 0.94) < 0.08;
      // Diagonal fold crease line across the cone
      const isFold = Math.abs(ck - (0.35 - k * 0.7)) < 0.07;
      let color;
      if (isRim) color = '#e4edf9';
      else if (isFold) color = '#9ab3d6';
      else color = ck > (0.35 - k * 0.7) ? '#6f87ab' : '#53688a';

      items.push({
        x,
        y: py,
        color,
        size: 3.15,
        rot: ck * 0.14,
        layer: 'frontWrap',
        phase: hash(row * 59 + c * 13) * 6.28,
        text: 'DERYA',
      });
    }
  }

  // 7. LUSH SATIN PINK RIBBON BOW at waist (y = 66)
  // Left & right sculpted bow loops
  for (let side of [-1, 1]) {
    for (let a = 0; a < 34; a++) {
      const t = (a / 34) * Math.PI * 2;
      const lx = side * (16 + Math.cos(t) * 20);
      const ly = 66 + Math.sin(t) * (11 + Math.abs(Math.cos(t)) * 4);
      items.push({
        x: lx,
        y: ly,
        color: Math.sin(t) < 0 ? '#ffb5d2' : '#ff5e99',
        size: 3.0,
        rot: side * 0.12,
        layer: 'bow',
        phase: a * 0.25,
        text: 'DERYA',
      });
    }
  }
  // Center bow knot
  for (let r = -2; r <= 2; r++) {
    for (let c = -2; c <= 2; c++) {
      items.push({
        x: c * 3.2,
        y: 66 + r * 2.8,
        color: r < 0 ? '#ffd1e3' : '#ff4d8c',
        size: 3.0,
        rot: 0,
        layer: 'bow',
        phase: r + c,
        text: 'DERYA',
      });
    }
  }
  // Flowing S-curved ribbon tails
  for (let side of [-1, 1]) {
    for (let s = 0; s < 18; s++) {
      const k = s / 17;
      const tx = side * (7 + k * 28 + Math.sin(k * 4.5) * 6);
      const ty = 73 + k * 54;
      items.push({
        x: tx,
        y: ty,
        color: s % 3 === 0 ? '#ffadd0' : '#ff6b9d',
        size: 3.0,
        rot: side * 0.3,
        layer: 'bow',
        phase: s * 0.4,
        text: 'DERYA',
      });
    }
  }

  // 8. Center Hero "DERYA" luminous portal badge inside the center hero tulip (0, -64)
  const deryaPortalPixels = [];
  const word = 'DERYA';
  const charW = 5;
  const gap = 1.4;
  const totalCols = word.length * charW + (word.length - 1) * gap;
  const pixelStep = 1.35;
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

  return { items, deryaPortalPixels };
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

    this.bouquet = createBouquetData();
    this.bouquetSprite = this.bakeBouquetSprite();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        this.bouquetSprite = this.bakeBouquetSprite();
      });
    }
    this.stars = createStarfield(160);
    this.rain = createRaindrops(120);
    this.petals = createPetals(50);
    this.fireworks = [];

    this.resize();
  }

  // Pre-render the 3,500+ "DERYA" bouquet ONCE into layered 6x Hi-DPI offscreen sprites
  // so it both animates smoothly (growing stems -> paper -> 3 tulip bloom waves -> bow) AND runs at locked 60fps!
  bakeBouquetSprite() {
    const minX = -155;
    const maxX = 155;
    const minY = -175;
    const maxY = 165;
    const w = maxX - minX;
    const h = maxY - minY;
    const res = 6;

    const groups = {
      backWrap: [],
      greenery: [],
      wave1: [],
      wave2: [],
      wave3: [],
      frontWrap: [],
      bow: [],
    };

    for (const pt of this.bouquet.items) {
      if (pt.layer === 'backWrap') groups.backWrap.push(pt);
      else if (pt.layer === 'leaf' || pt.layer === 'stem') groups.greenery.push(pt);
      else if (pt.layer === 'petalWave1') groups.wave1.push(pt);
      else if (pt.layer === 'petalWave2') groups.wave2.push(pt);
      else if (pt.layer === 'petalWave3' || pt.layer === 'cipso') groups.wave3.push(pt);
      else if (pt.layer === 'frontWrap') groups.frontWrap.push(pt);
      else if (pt.layer === 'bow') groups.bow.push(pt);
    }

    const renderLayer = (list) => {
      const off = document.createElement('canvas');
      off.width = Math.round(w * res);
      off.height = Math.round(h * res);
      const octx = off.getContext('2d');
      octx.scale(res, res);
      octx.translate(-minX, -minY);
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';

      let lastFont = '';
      for (const pt of list) {
        const fStr = `600 ${(pt.size * 0.94).toFixed(2)}px "JetBrains Mono", monospace`;
        if (fStr !== lastFont) {
          octx.font = fStr;
          lastFont = fStr;
        }
        octx.fillStyle = pt.color;
        if (Math.abs(pt.rot) > 0.04) {
          octx.save();
          octx.translate(pt.x, pt.y);
          octx.rotate(pt.rot);
          octx.fillText(pt.text, 0, 0);
          octx.restore();
        } else {
          octx.fillText(pt.text, pt.x, pt.y);
        }
      }
      return off;
    };

    const layers = {
      backWrap: renderLayer(groups.backWrap),
      greenery: renderLayer(groups.greenery),
      wave1: renderLayer(groups.wave1),
      wave2: renderLayer(groups.wave2),
      wave3: renderLayer(groups.wave3),
      frontWrap: renderLayer(groups.frontWrap),
      bow: renderLayer(groups.bow),
    };

    return { layers, minX, minY, w, h };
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

    // 9-month passing counter + whispered self-deception lies floating in the rain
    const monthsPassed = Math.min(9, Math.floor(st / 0.85) + 1);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.font = '500 11px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(170, 198, 240, 0.72)';
    ctx.fillText(`geçen zaman · ${monthsPassed}. ay / 9 ay`, W * 0.5, groundY - 142);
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

    // Fast-forward bloom smoothly if user zooms in right away
    const bt = zoom > 1.25 ? Math.max(st, 3.6) : st;

    // Soft stars behind bouquet
    ctx.font = '10px "JetBrains Mono", monospace';
    for (let i = 0; i < 60; i++) {
      const s = this.stars[i];
      const a = 0.15 + 0.35 * (0.5 + 0.5 * Math.sin(t * 2 + s.twinkle));
      ctx.fillStyle = `rgba(255, 224, 240, ${a * layerAlpha})`;
      ctx.fillText(s.glyph, s.x * W, s.y * H);
    }

    // Gentle magical rain/stardust waking the bouquet during the first 1.6s (just like the tulip reel!)
    const wakeRainAlpha = (1 - smoothstep(1.2, 2.2, bt)) * (1 - smoothstep(1.0, 1.6, zoom));
    if (wakeRainAlpha > 0.01) {
      ctx.strokeStyle = 'rgba(155, 210, 255, 0.42)';
      ctx.lineWidth = 1.2;
      for (let i = 0; i < 55; i++) {
        const d = this.rain[i];
        const rx = cx + (d.x - 0.5) * Math.min(W * 0.65, 360);
        const ry = ((d.y + t * d.speed * 1.15) % 1) * H * 0.72;
        ctx.globalAlpha = layerAlpha * wakeRainAlpha * d.alpha * 1.2;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - 2, ry + d.len * 1.1);
        ctx.stroke();
      }
      ctx.globalAlpha = layerAlpha;
    }

    // At 1.0x -> 2.1x, our custom Boy steps slightly forward offering the blooming bouquet to Derya!
    const isMobile = W < 640;
    const couplePresence = 1 - smoothstep(1.15, 2.15, zoom);
    if (couplePresence > 0.01) {
      const groundY = isMobile ? H * 0.79 : H * 0.78;
      const charScale = isMobile ? clamp(W / 410, 0.82, 1.08) : clamp(Math.min(W, H) / 640, 0.85, 1.28);
      const offset = (zoom - 1) * 150;
      const boyOfferStep = smoothstep(0.0, 1.2, bt);

      ctx.fillStyle = `rgba(255, 160, 195, ${0.18 * couplePresence})`;
      ctx.fillRect(W * 0.08, groundY, W * 0.84, 1);

      drawBoy(ctx, lerp(W * 0.14, W * (isMobile ? 0.17 : 0.21), boyOfferStep) - offset, groundY, charScale, t, {
        facing: 1,
        walking: bt < 1.1,
        holdingBouquet: bt > 0.5,
        alpha: couplePresence,
      });

      drawGirl(ctx, W * (isMobile ? 0.83 : 0.79) + offset, groundY, charScale, t, {
        facing: -1,
        happy: bt > 1.6,
        alpha: couplePresence,
      });
    }

    // Sculpted Florist Bouquet zooming smoothly into its hero tulip center (0, -64)
    const baseFit = isMobile ? clamp(W / 445, 0.58, 0.84) : clamp(Math.min(W, H) / 520, 0.72, 1.26);
    const zoomScale = baseFit * Math.pow(zoom, 1.48);

    const focusY = lerp(-4, -64, smoothstep(1.0, 2.4, zoom));
    const anchorY = lerp(isMobile ? H * 0.56 : H * 0.46, cy, smoothstep(1.0, 2.4, zoom));
    const gentleSway = Math.sin(t * 1.4) * 0.012 * (1 - smoothstep(2.0, 3.8, zoom));

    ctx.save();
    ctx.translate(cx, anchorY);
    ctx.rotate(gentleSway);
    ctx.scale(zoomScale, zoomScale);
    ctx.translate(0, -focusY);

    // Growing radiant rose halo behind the bouquet as flowers bloom
    const haloMix = smoothstep(0.4, 2.5, bt);
    if (haloMix > 0.01) {
      const aura = ctx.createRadialGradient(0, -56, 10, 0, -56, 165 * haloMix);
      aura.addColorStop(0, `rgba(255, 107, 157, ${0.28 * haloMix})`);
      aura.addColorStop(0.55, `rgba(245, 201, 123, ${0.12 * haloMix})`);
      aura.addColorStop(1, 'rgba(255, 107, 157, 0)');
      ctx.globalAlpha = layerAlpha;
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, -56, 165 * haloMix, 0, Math.PI * 2);
      ctx.fill();
    }

    const sp = this.bouquetSprite;
    const L = sp.layers;
    const easeOutBack = (x) => {
      const c1 = 1.70158;
      const c3 = c1 + 1;
      return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
    };

    // Helper: draw one pre-baked layer with elastic bloom around pivot (px, py)
    const drawBloomingLayer = (img, startT, endT, pivX, pivY, startScale = 0.25) => {
      const prog = clamp((bt - startT) / (endT - startT), 0, 1);
      if (prog <= 0.001) return 0;
      const eased = easeOutBack(prog);
      const sc = lerp(startScale, 1.0, eased);
      ctx.save();
      ctx.globalAlpha = layerAlpha * smoothstep(0, 0.35, prog);
      ctx.translate(pivX, pivY);
      ctx.scale(sc, sc);
      ctx.translate(-pivX, -pivY);
      ctx.drawImage(img, sp.minX, sp.minY, sp.w, sp.h);
      ctx.restore();
      return prog;
    };

    // 1. Back florist paper unfolds smoothly upward from waist (0.45s -> 1.35s)
    drawBloomingLayer(L.backWrap, 0.45, 1.35, 0, 56, 0.18);

    // 2. Green stems & leaves grow bottom-to-top from base (0.15s -> 1.15s)
    const stemProg = clamp((bt - 0.15) / 1.0, 0, 1);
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

    // 3. Three staggered waves of tulips blooming open like buds!
    drawBloomingLayer(L.wave3, 1.55, 2.45, 0, -90, 0.18); // outer crown + baby's breath
    drawBloomingLayer(L.wave2, 1.20, 2.05, 0, -76, 0.20); // mid tulips
    drawBloomingLayer(L.wave1, 0.85, 1.70, 0, -64, 0.22); // hero center tulips bloom first!

    // 4. Front V-fold wrapping paper closes smoothly around stems (1.45s -> 2.30s)
    drawBloomingLayer(L.frontWrap, 1.45, 2.30, 0, 96, 0.22);

    // 5. Pink satin ribbon bow ties itself at the waist with a joyful pop (2.05s -> 2.85s)
    drawBloomingLayer(L.bow, 2.05, 2.85, 0, 68, 0.10);

    // Subtle living shimmer sparkles dancing over the blossoms once blooming starts
    const sparkleAlpha = smoothstep(0.9, 2.2, bt);
    if (sparkleAlpha > 0.01) {
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '4px "JetBrains Mono", monospace';
      for (let i = 0; i < 18; i++) {
        const sx = (hash(i * 41.7) - 0.5) * 180;
        const sy = -135 + hash(i * 83.1) * 105;
        const tw = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * 3.4 + i * 1.7));
        ctx.globalAlpha = layerAlpha * sparkleAlpha * tw * 0.78;
        ctx.fillStyle = i % 2 === 0 ? '#fff5d6' : '#ffd1e3';
        ctx.fillText('✦', sx, sy);
      }
    }

    // Center hero golden pixel "DERYA" shimmer inside the middle rose as you approach portal zoom!
    const portalGlow = smoothstep(2.1, 3.3, zoom);
    if (portalGlow > 0.02) {
      const g = ctx.createRadialGradient(0, -64, 2, 0, -64, 28);
      g.addColorStop(0, `rgba(12, 6, 20, ${0.78 * portalGlow})`);
      g.addColorStop(0.65, `rgba(255, 107, 157, ${0.22 * portalGlow})`);
      g.addColorStop(1, 'rgba(255, 107, 157, 0)');
      ctx.globalAlpha = layerAlpha;
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, -64, 28, 0, Math.PI * 2);
      ctx.fill();

      for (const dp of this.bouquet.deryaPortalPixels) {
        const pulse = 0.78 + 0.22 * Math.sin(t * 4.2 + dp.phase);
        ctx.globalAlpha = layerAlpha * portalGlow * pulse;
        ctx.fillStyle = 'rgba(255, 107, 157, 0.65)';
        ctx.fillRect(dp.x - 0.85, dp.y - 0.85, 1.7, 1.7);
        ctx.fillStyle = '#fff6d6';
        ctx.fillRect(dp.x - 0.5, dp.y - 0.5, 1.0, 1.0);
      }

      if (portalGlow > 0.45) {
        const subA = layerAlpha * smoothstep(0.45, 0.9, portalGlow);
        ctx.globalAlpha = subA * 0.82;
        ctx.fillStyle = '#070812';
        ctx.fillRect(-43, -55.8, 86, 5.4);
        ctx.globalAlpha = subA * 0.98;
        ctx.fillStyle = '#ffe6f0';
        ctx.font = '2.9px "JetBrains Mono", monospace';
        ctx.fillText('✦ her pikselde DERYA — daha da yakınlaştır ✦', 0, -53.1);
      }
    }

    ctx.restore();

    // Floating falling petals in screen space (single batched font)
    ctx.font = '12px "JetBrains Mono", monospace';
    ctx.globalAlpha = layerAlpha * 0.55;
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
