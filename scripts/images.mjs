// Creates the LinkedIn preview image and the PNG icons in public/.
// Run "npm run images" after changing the name, headline or standing photo.
import { readFile } from 'node:fs/promises';
import sharp from 'sharp';

const root = new URL('../', import.meta.url);
const at = (path) => new URL(path, root).pathname;
const { name, headline } = JSON.parse(await readFile(new URL('src/content/site/profile.json', root)));

const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const parts = headline.split(', ');
const lines = parts
  .map((part, i) => `<text x="72" y="${385 + i * 46}" font-size="30" fill="#24272a" font-family="Helvetica Neue, Arial, sans-serif">${escape(part)}</text>`)
  .join('');
const [first, ...rest] = name.split(' ');
const card = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#f1f2f0"/>
  <rect x="72" y="128" width="64" height="6" fill="#a8121b"/>
  <g font-family="Palatino, Georgia, serif" font-size="84" fill="#24272a">
    <text x="69" y="222">${escape(first)}</text><text x="69" y="312">${escape(rest.join(' '))}</text>
  </g>${lines}</svg>`;

const photo = await sharp(at('photos/udana-graduation-portrait-standing.jpg'))
  .extract({ left: 322, top: 215, width: 976, height: 1230 })
  .resize(500, 630)
  .toBuffer();
await sharp(Buffer.from(card))
  .composite([{ input: photo, left: 700, top: 0 }])
  .jpeg({ quality: 88 })
  .toFile(at('public/og-image.jpg'));

const icon = await readFile(at('public/favicon.svg'));
await sharp(icon, { density: 300 }).resize(32).png().toFile(at('public/favicon-32.png'));
await sharp(icon, { density: 600 }).resize(180).flatten({ background: '#a8121b' }).png().toFile(at('public/apple-touch-icon.png'));
