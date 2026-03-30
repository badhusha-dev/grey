import sharp from 'sharp';
import path from 'path';
import fs from 'fs/promises';

const baseDir = path.join(process.cwd(), 'public', 'images');

async function analyzeDir(dir) {
  const files = await fs.readdir(dir, { withFileTypes: true });
  for (const f of files) {
    const full = path.join(dir, f.name);
    if (f.isDirectory()) {
      await analyzeDir(full);
    } else if (f.name.endsWith('.webp') || f.name.endsWith('.png') || f.name.endsWith('.jpg')) {
      try {
        const meta = await sharp(full).metadata();
        const stat = await fs.stat(full);
        const kb = Math.round(stat.size / 1024);
        const rel = full.replace(process.cwd(), '');
        const quality = meta.width < 600 ? '❌ LOW' : meta.width < 900 ? '⚠️  MED' : '✅ OK ';
        console.log(`${quality} | ${String(meta.width).padStart(4)}×${String(meta.height || 0).padEnd(4)} | ${String(kb).padStart(4)}KB | ${rel}`);
      } catch (e) {
        console.log(`ERR | ${full}: ${e.message}`);
      }
    }
  }
}

analyzeDir(baseDir).then(() => console.log('\nAudit complete.'));
