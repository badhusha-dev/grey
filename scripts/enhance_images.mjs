import fs from 'fs/promises';
import path from 'path';
import sharp from 'sharp';

const artifactDir = 'C:\\Users\\user\\.gemini\\antigravity\\brain\\1915e8ac-0968-4ef2-88ff-1590864a43f7';
const outDirBase = path.join(process.cwd(), 'public', 'images');

const images = [
  { file: 'premium_checked_shirt_1774903146628.png', cat: 'products/shirts', name: 'grey-checked-casual-shirt-01.webp', type: '1:1' },
  { file: 'premium_formal_shirt_1774903178583.png', cat: 'products/shirts', name: 'slim-fit-plain-formal-shirt-01.webp', type: '1:1' },
  { file: 'premium_oversized_tshirt_1774903130274.png', cat: 'products/tshirts', name: 'grey-oversized-tshirt-01.webp', type: '1:1' },
  { file: 'premium_streetwear_graphic_1774903162983.png', cat: 'products/streetwear', name: 'graphic-long-sleeve-streetwear-tee-01.webp', type: '1:1' },
  { file: 'premium_sneaker_1774903193172.png', cat: 'products/footwear', name: 'premium-streetwear-sneaker-01.webp', type: '1:1' },
  { file: 'premium_store_exterior_1774903210043.png', cat: 'store', name: 'exterior-hd.webp', type: '16:9' },
  { file: 'premium_store_interior_1774903227789.png', cat: 'store', name: 'interior-hd.webp', type: '16:9' }
];

async function main() {
  for (const img of images) {
    const inputPath = path.join(artifactDir, img.file);
    const outputDir = path.join(outDirBase, img.cat);
    
    await fs.mkdir(outputDir, { recursive: true });
    
    const outputPath = path.join(outputDir, img.name);
    console.log(`Processing: ${img.file} -> ${img.name}`);
    
    let pipeline = sharp(inputPath).webp({ quality: 90, effort: 6 }).normalize();
    
    if (img.type === '1:1') {
      pipeline = pipeline.resize(1024, 1024, { fit: 'cover' });
    } else if (img.type === '16:9') {
      pipeline = pipeline.resize(1920, 1080, { fit: 'cover' });
    }
    
    await pipeline.toFile(outputPath);
  }
  console.log('All super high resolution premium images processed via WebP!');
}

main().catch(console.error);
