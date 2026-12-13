// Generates the static brand assets in public/: og.png (1200x630), favicon.svg, apple-touch-icon.png (180x180).
// Run with `pnpm assets` after changing the name, headline or palette, then commit the output.
//
// Text is drawn as glyph outlines read from the self-hosted fonts, so the PNGs use Archivo and
// Space Grotesk without installing them. The fonts are read at their default instance (fontkitten
// cannot apply variations to a WOFF2 file), and a same-colour stroke brings the weight up.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { create } from 'fontkitten';
import sharp from 'sharp';

const root = new URL('../', import.meta.url);
const fromRoot = (path) => fileURLToPath(new URL(path, root));

const archivo = create(
  readFileSync(fromRoot('node_modules/@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2')),
);
const grotesk = create(
  readFileSync(
    fromRoot('node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2'),
  ),
);

const palette = {
  bg: '#0c0c0a',
  fg: '#f2efe6',
  muted: '#a39e90',
  border: '#2c2a22',
  rule: '#2c2a22',
  accent: '#ff5a1f',
  darkBg: '#0c0c0a',
  darkFg: '#f2efe6',
};

// Manual kerning for the pairs that need it (fontkitten does no shaping).
const kerning = { Ty: -60, AT: -30 };

function measure(font, text, tracking = 0) {
  const glyphs = font.glyphsForString(text);
  let width = 0;
  glyphs.forEach((glyph, index) => {
    width += glyph.advanceWidth + tracking;
    const pair = text.slice(index, index + 2);
    if (kerning[pair]) width += kerning[pair];
  });
  return width - tracking;
}

/**
 * Returns an SVG group drawing `text` with its baseline at (x, y).
 * `size` is the font size in px, `tracking` and `embolden` are in font units.
 */
function textGroup(font, text, { x, y, size, fill, tracking = 0, embolden = 0 }) {
  const scale = size / font.unitsPerEm;
  let cursor = 0;
  const paths = font.glyphsForString(text).map((glyph, index) => {
    const d = glyph.path.toSVG();
    const path = d ? `<path transform="translate(${cursor} 0)" d="${d}"/>` : '';
    cursor += glyph.advanceWidth + tracking;
    const pair = text.slice(index, index + 2);
    if (kerning[pair]) cursor += kerning[pair];
    return path;
  });
  const stroke = embolden ? ` stroke="${fill}" stroke-width="${embolden}" stroke-linejoin="round"` : '';
  return `<g transform="translate(${x} ${y}) scale(${scale} ${-scale})" fill="${fill}"${stroke}>${paths.join('')}</g>`;
}

function ogSvg() {
  const width = 1200;
  const height = 630;
  const pad = 72;
  const nameSize = 168;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="${width}" height="${height}" fill="${palette.bg}"/>
  <rect x="24.5" y="24.5" width="${width - 49}" height="${height - 49}" fill="none" stroke="${palette.rule}" stroke-width="1"/>
  <line x1="24" y1="112.5" x2="${width - 24}" y2="112.5" stroke="${palette.rule}" stroke-width="1"/>
  ${textGroup(grotesk, 'atytenko.com', { x: pad, y: 80, size: 24, fill: palette.muted, tracking: 20, embolden: 30 })}
  <rect x="${width - pad - 24}" y="56" width="24" height="24" fill="${palette.accent}"/>
  ${textGroup(archivo, 'Andrii', { x: pad - 8, y: 300, size: nameSize, fill: palette.fg, tracking: -6, embolden: 24 })}
  ${textGroup(archivo, 'Tytenko', { x: pad - 8, y: 448, size: nameSize, fill: palette.fg, tracking: -6, embolden: 24 })}
  <line x1="24" y1="510.5" x2="${width - 24}" y2="510.5" stroke="${palette.rule}" stroke-width="1"/>
  <rect x="${pad}" y="544" width="8" height="40" fill="${palette.accent}"/>
  ${textGroup(grotesk, 'Senior product engineer, frontend and AI', { x: pad + 28, y: 576, size: 40, fill: palette.fg, embolden: 40 })}
</svg>`;
}

function monogram(size, bg, fg) {
  const fontSize = size * 0.5;
  const scale = fontSize / archivo.unitsPerEm;
  const tracking = -20;
  const textWidth = measure(archivo, 'AT', tracking) * scale;
  const capHeight = archivo.capHeight * scale;
  const x = (size - textWidth) / 2;
  const y = (size + capHeight) / 2;
  return {
    rect: `<rect width="${size}" height="${size}" fill="${bg}"/>`,
    text: textGroup(archivo, 'AT', { x, y, size: fontSize, fill: fg, tracking, embolden: 50 }),
  };
}

function faviconSvg() {
  const size = 32;
  const { text } = monogram(size, palette.darkBg, palette.darkFg);
  // Dark tile on light browser chrome, light tile on dark chrome.
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <style>
    .tile { fill: ${palette.darkBg}; }
    .mark g { fill: ${palette.darkFg}; stroke: ${palette.darkFg}; }
    @media (prefers-color-scheme: dark) {
      .tile { fill: ${palette.darkFg}; }
      .mark g { fill: ${palette.darkBg}; stroke: ${palette.darkBg}; }
    }
  </style>
  <rect class="tile" width="${size}" height="${size}"/>
  <g class="mark">${text}</g>
</svg>
`;
}

function appleTouchSvg() {
  const size = 180;
  const { rect, text } = monogram(size, palette.darkBg, palette.darkFg);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">${rect}${text}</svg>`;
}

await sharp(Buffer.from(ogSvg())).png({ compressionLevel: 9 }).toFile(fromRoot('public/og.png'));
await sharp(Buffer.from(appleTouchSvg())).png({ compressionLevel: 9 }).toFile(fromRoot('public/apple-touch-icon.png'));
writeFileSync(fromRoot('public/favicon.svg'), faviconSvg());

console.log('Wrote public/og.png, public/apple-touch-icon.png, public/favicon.svg');
