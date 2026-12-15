/**
 * Zero-dependency web asset bundler for Capacitor Android/iOS builds.
 * Copies only clean App runtime files into ./www (excludes node_modules, android, backend-starter, .git).
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'www');

const ITEMS = [
  'index.html',
  'styles.css',
  'manifest.json',
  'js',
  'assets',
  'legal',
  'store-assets',
];

function copyRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      if (entry.endsWith('.md')) continue;
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

for (const item of ITEMS) {
  copyRecursive(path.join(ROOT, item), path.join(OUT, item));
}

console.log('[CloudTrip] Prepared clean web bundle in ./www');
