// Zeigt, welche Platzhalter noch offen sind
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dateien = (ordner) => readdirSync(ordner).flatMap((n) => {
  const p = join(ordner, n);
  return statSync(p).isDirectory() ? dateien(p) : [p];
});

let offen = 0;
for (const datei of [...dateien('src/data'), ...dateien('src/content'), 'astro.config.mjs']) {
  readFileSync(datei, 'utf8').split('\n').forEach((zeile, i) => {
    if (zeile.trim().startsWith('//') || zeile.startsWith('#')) return;
    if (zeile.includes('TEXT:') && !zeile.includes('"TEXT:"') || zeile.includes("site: 'https://cannonball1234.github.io'")) {
      console.log(`${datei}:${i + 1}  ${zeile.trim()}`);
      offen++;
    }
  });
}
console.log(offen ? `\n${offen} Platzhalter offen` : 'Keine Platzhalter mehr offen');
