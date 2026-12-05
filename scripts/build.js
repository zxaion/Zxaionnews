const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const out = path.join(root, 'dist');
const ignored = new Set(['.git', 'node_modules', 'dist', '.github', 'server.js', 'package.json', 'package-lock.json', '.env', '.env.example']);
function copy(source, target) {
  fs.mkdirSync(target, { recursive: true });
  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    if (ignored.has(entry.name) || entry.name === 'scripts') continue;
    const from = path.join(source, entry.name);
    const to = path.join(target, entry.name);
    if (entry.isDirectory()) copy(from, to);
    else if (!entry.name.endsWith('.md')) fs.copyFileSync(from, to);
  }
}
fs.rmSync(out, { recursive: true, force: true });
copy(root, out);
console.log('Static site built into dist/');
