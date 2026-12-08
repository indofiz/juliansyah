/**
 * App icons from the J mark (public/FAVICON.png, redrawn as shapes so every
 * size is sharp). Run `npm run icons` after changing the mark.
 *
 *   src/app/icon.svg          browser tab icon
 *   src/app/favicon.ico       16, 32 and 48 px, for browsers without SVG icons (copied to public/)
 *   src/app/apple-icon.png    180×180, iOS home screen (full-bleed, iOS rounds it)
 *   public/icons/icon-192.png, icon-512.png    web manifest, round like the favicon
 *   public/icons/maskable-512.png               web manifest, full-bleed, mark in the safe zone
 *
 * Geometry is in the 412×412 space of FAVICON.png: a black disc, a white J
 * (43.5 thick) and the orange bar above it (#fa7300 since 2026-12-08, the
 * site's default "orange" palette; FAVICON.png's was #ff5029). These icons keep those
 * colours; the header's J (Logo in ui/primitives.tsx) has the same shapes,
 * with the bar in the visitor's accent palette (orange, the default, matches).
 */
import fs from "node:fs";
import path from "node:path";
import { PNG } from "pngjs";

const SIZE = 412;
const C = SIZE / 2;
const INK = [0, 0, 0];
const WHITE = [255, 255, 255];
const BAR_HEX = "#fa7300"; // = the accent of the "orange" palette (src/lib/palettes.ts)
const BAR = [1, 3, 5].map((i) => parseInt(BAR_HEX.slice(i, i + 2), 16));

// The J: top bar, right stem, left leg, and the bowl joining them.
const J = { left: 119, right: 292.5, top: 142, barBottom: 185.5, stem: 249, leg: 162.5, legTop: 228, bowlY: 260 };
const bowlX = (J.left + J.right) / 2;
const outerR = (J.right - J.left) / 2;
const innerR = (J.stem - J.leg) / 2;
const RED = { x0: 183, y0: 64, x1: 293, y1: 108 };

const inRect = (x, y, x0, y0, x1, y1) => x >= x0 && x <= x1 && y >= y0 && y <= y1;
function inJ(x, y) {
  if (inRect(x, y, J.left, J.top, J.right, J.barBottom)) return true;
  if (inRect(x, y, J.stem, J.top, J.right, J.bowlY)) return true;
  if (inRect(x, y, J.left, J.legTop, J.leg, J.bowlY)) return true;
  if (y > J.bowlY) {
    const d = Math.hypot(x - bowlX, y - J.bowlY);
    return d <= outerR && d >= innerR;
  }
  return false;
}

/** Colour of the mark at a point of the 412 space (the disc's clip is applied by render). */
function sample(x, y) {
  if (inJ(x, y)) return WHITE;
  if (inRect(x, y, RED.x0, RED.y0, RED.x1, RED.y1)) return BAR;
  return INK;
}

/**
 * Renders `px`×`px`. `scale` shrinks the mark around the centre (maskable
 * icons keep it inside the 80% safe circle); `round` clips to the disc.
 */
function render(px, { round, scale = 1 }) {
  const png = new PNG({ width: px, height: px });
  const N = 4; // 4×4 samples per pixel
  for (let py = 0; py < px; py++) {
    for (let qx = 0; qx < px; qx++) {
      let r = 0, g = 0, b = 0, a = 0;
      for (let sy = 0; sy < N; sy++) {
        for (let sx = 0; sx < N; sx++) {
          const ux = ((qx + (sx + 0.5) / N) / px) * SIZE;
          const uy = ((py + (sy + 0.5) / N) / px) * SIZE;
          if (round && Math.hypot(ux - C, uy - C) > C) continue;
          const c = sample(C + (ux - C) / scale, C + (uy - C) / scale);
          r += c[0]; g += c[1]; b += c[2]; a++;
        }
      }
      const i = (py * px + qx) * 4;
      png.data[i] = a ? Math.round(r / a) : 0;
      png.data[i + 1] = a ? Math.round(g / a) : 0;
      png.data[i + 2] = a ? Math.round(b / a) : 0;
      png.data[i + 3] = Math.round((a / (N * N)) * 255);
    }
  }
  return PNG.sync.write(png);
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}">
  <circle cx="${C}" cy="${C}" r="${C}" fill="#000"/>
  <rect x="${RED.x0}" y="${RED.y0}" width="${RED.x1 - RED.x0}" height="${RED.y1 - RED.y0}" fill="${BAR_HEX}"/>
  <path fill="#fff" d="M${J.left} ${J.top}H${J.right}V${J.bowlY}A${outerR} ${outerR} 0 0 1 ${J.left} ${J.bowlY}V${J.legTop}H${J.leg}V${J.bowlY}A${innerR} ${innerR} 0 0 0 ${J.stem} ${J.bowlY}V${J.barBottom}H${J.left}Z"/>
</svg>
`;

const root = path.resolve(import.meta.dirname, "..");
const out = (rel, data) => {
  const file = path.join(root, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, data);
  console.log(`${rel}  ${(data.length / 1024).toFixed(1)} KB`);
};

/** An .ico holding PNG images (every current browser reads PNG inside .ico). */
function ico(sizes) {
  const pngs = sizes.map((px) => render(px, { round: true }));
  const head = Buffer.alloc(6 + 16 * sizes.length);
  head.writeUInt16LE(0, 0);
  head.writeUInt16LE(1, 2); // icon
  head.writeUInt16LE(sizes.length, 4);
  let offset = head.length;
  sizes.forEach((px, i) => {
    const e = 6 + 16 * i;
    head.writeUInt8(px >= 256 ? 0 : px, e);
    head.writeUInt8(px >= 256 ? 0 : px, e + 1);
    head.writeUInt16LE(1, e + 4); // planes
    head.writeUInt16LE(32, e + 6); // bits per pixel
    head.writeUInt32LE(pngs[i].length, e + 8);
    head.writeUInt32LE(offset, e + 12);
    offset += pngs[i].length;
  });
  return Buffer.concat([head, ...pngs]);
}

out("src/app/icon.svg", svg);
const favicon = ico([16, 32, 48]);
out("src/app/favicon.ico", favicon);
out("public/favicon.ico", favicon);
// The mark's farthest corner sits ~0.8 of the radius out; 0.92 keeps it off the edge on a rounded square.
out("src/app/apple-icon.png", render(180, { round: false, scale: 0.92 }));
out("public/icons/icon-192.png", render(192, { round: true }));
out("public/icons/icon-512.png", render(512, { round: true }));
// Maskable: the safe zone is a circle of 40% of the size; the mark reaches ~40.3% at scale 1.
out("public/icons/maskable-512.png", render(512, { round: false, scale: 0.78 }));
