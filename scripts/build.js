const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const out = path.join(root, 'dist');
const ignored = new Set(['.git', 'node_modules', 'dist', '.github', 'public', 'server.js', 'package.json', 'package-lock.json', '.env', '.env.example']);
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

// Copy brand PNG assets and Hero background MP4 from public/assets/aistudio into dist/assets/aistudio
const aistudioSrc = path.join(root, 'public', 'assets', 'aistudio');
const aistudioDest = path.join(out, 'assets', 'aistudio');
if (fs.existsSync(aistudioSrc)) {
  fs.mkdirSync(aistudioDest, { recursive: true });
  for (const entry of fs.readdirSync(aistudioSrc, { withFileTypes: true })) {
    const isHeroVideo = entry.name === 'New_Project__C827F74__cd95c769.mp4';
    const isImage = /\.(png|jpe?g|webp|svg)$/i.test(entry.name);
    if (entry.isFile() && (isImage || isHeroVideo)) {
      fs.copyFileSync(path.join(aistudioSrc, entry.name), path.join(aistudioDest, entry.name));
    }
  }
}

// Copy minimal Three.js ES modules locally so 3D scenes work offline with zero CDN dependency
const threeDest = path.join(out, 'vendor', 'three');
const threeBuild = path.join(root, 'node_modules', 'three', 'build');
const roomEnvSrc = path.join(root, 'node_modules', 'three', 'examples', 'jsm', 'environments', 'RoomEnvironment.js');
if (fs.existsSync(threeBuild)) {
  fs.mkdirSync(threeDest, { recursive: true });
  for (const file of ['three.module.js', 'three.core.js']) {
    const srcFile = path.join(threeBuild, file);
    if (fs.existsSync(srcFile)) fs.copyFileSync(srcFile, path.join(threeDest, file));
  }
  if (fs.existsSync(roomEnvSrc)) {
    fs.copyFileSync(roomEnvSrc, path.join(threeDest, 'RoomEnvironment.js'));
  }
}

console.log('Static site built into dist/');
