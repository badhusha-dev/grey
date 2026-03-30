import sharp from 'sharp';
import path from 'path';
import fs from 'fs/promises';

const artifactDir = 'C:\\Users\\user\\.gemini\\antigravity\\brain\\1915e8ac-0968-4ef2-88ff-1590864a43f7';
const publicDir = path.join(process.cwd(), 'public', 'images');

// Map: source filename → { dest folder, dest filename, category }
const imageMap = [
  // ── SHIRTS ──────────────────────────────────────────────────────
  {
    src: 'grey_checked_shirt_product_1774904590149.png',
    dest: 'products/shirts/grey-checked-casual-shirt.webp',
    label: 'Grey Checked Casual Shirt'
  },
  {
    src: 'slim_fit_plain_white_shirt_1774904652486.png',
    dest: 'products/shirts/slim-fit-plain-white-shirt.webp',
    label: 'Slim Fit Plain White Shirt'
  },
  {
    src: 'premium_formal_shirt_1774903178583.png',
    dest: 'products/shirts/slim-fit-charcoal-formal-shirt.webp',
    label: 'Slim Fit Charcoal Formal Shirt'
  },
  {
    src: 'premium_checked_shirt_1774903146628.png',
    dest: 'products/shirts/grey-white-checked-shirt.webp',
    label: 'Grey White Checked Shirt'
  },

  // ── T-SHIRTS ─────────────────────────────────────────────────────
  {
    src: 'black_oversized_tshirt_product_1774904605482.png',
    dest: 'products/tshirts/black-oversized-tshirt.webp',
    label: 'Black Oversized T-Shirt'
  },
  {
    src: 'premium_oversized_tshirt_1774903130274.png',
    dest: 'products/tshirts/grey-oversized-tshirt.webp',
    label: 'Grey Oversized T-Shirt'
  },
  {
    src: 'white_printed_streetwear_tshirt_1774904620411.png',
    dest: 'products/tshirts/white-printed-streetwear-tee.webp',
    label: 'White Printed Streetwear Tee'
  },

  // ── STREETWEAR ───────────────────────────────────────────────────
  {
    src: 'premium_streetwear_graphic_1774903162983.png',
    dest: 'products/streetwear/streetwear-graphic-tee.webp',
    label: 'Streetwear Graphic Tee'
  },
  {
    src: 'grey_streetwear_cargo_pants_1774904665983.png',
    dest: 'products/streetwear/dark-grey-cargo-pants.webp',
    label: 'Dark Grey Cargo Pants'
  },

  // ── FOOTWEAR ─────────────────────────────────────────────────────
  {
    src: 'grey_casual_sneakers_product_1774904635588.png',
    dest: 'products/footwear/grey-casual-sneakers.webp',
    label: 'Grey Casual Sneakers'
  },
  {
    src: 'premium_sneaker_1774903193172.png',
    dest: 'products/footwear/premium-chunky-sneakers.webp',
    label: 'Premium Chunky Sneakers'
  },

  // ── STORE ────────────────────────────────────────────────────────
  {
    src: 'premium_store_exterior_1774903210043.png',
    dest: 'store/grey-store-exterior.webp',
    label: 'Store Exterior',
    size: '16:9'
  },
  {
    src: 'premium_store_interior_1774903227789.png',
    dest: 'store/grey-store-interior.webp',
    label: 'Store Interior',
    size: '16:9'
  }
];

async function processImage(srcPath, destPath, size = '1:1') {
  await fs.mkdir(path.dirname(destPath), { recursive: true });

  let pipeline = sharp(srcPath)
    .sharpen({ sigma: 0.8, m1: 0.5, m2: 0.5 }) // light controlled sharpening only
    .webp({ quality: 92, effort: 6 });

  if (size === '1:1') {
    pipeline = pipeline.resize(1024, 1024, { fit: 'contain', background: { r: 248, g: 248, b: 248, alpha: 1 } });
  } else if (size === '16:9') {
    pipeline = pipeline.resize(1920, 1080, { fit: 'cover', position: 'center' });
  }

  await pipeline.toFile(destPath);
}

async function main() {
  let ok = 0, failed = 0;

  for (const img of imageMap) {
    const src = path.join(artifactDir, img.src);
    const dest = path.join(publicDir, img.dest);

    try {
      await fs.access(src); // verify source exists
      await processImage(src, dest, img.size || '1:1');
      const stat = await fs.stat(dest);
      const meta = await sharp(dest).metadata();
      console.log(`✅ ${img.label.padEnd(40)} → ${meta.width}×${meta.height} | ${Math.round(stat.size/1024)}KB`);
      ok++;
    } catch (e) {
      console.log(`❌ SKIP ${img.label} — ${e.message}`);
      failed++;
    }
  }

  console.log(`\nDone: ${ok} processed, ${failed} skipped.`);
}

main().catch(console.error);
