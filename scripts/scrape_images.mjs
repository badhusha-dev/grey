import fs from 'fs/promises';
import fsSync from 'fs';
import https from 'https';
import sharp from 'sharp';
import path from 'path';

const url = 'https://www.justdial.com/Tirunelveli/Grey-Mens-Wear-Opposite-To-Coffee-Mia-Melapalayam/0462PX462-X462-250312153407-H7T6_BZDET/photos';
const headers = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36'
};

async function fetchHTML(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

function extractImageUrls(html) {
  const fallbackRegex = /(https:\/\/images\.jdmagicbox\.com[^"'\\]+)/g;
  const matches = html.match(fallbackRegex);
  if(matches) {
     let unescaped = matches.map(u => u.replace(/\\u002F/g, '/').replace(/%2F/g, '/'));
     // Filter jd icons/logos
     let urls = [...new Set(unescaped)]
       .filter(u => u.includes('.jpg') || u.includes('.jpeg') || u.includes('.png'))
       .filter(u => !u.includes('logo') && !u.includes('icon') && !u.includes('placeholder'));
     return urls;
  }
  return [];
}

async function downloadImage(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers }, (res) => {
      if (res.statusCode !== 200) {
        reject(new Error(`Failed to GET ${url}: ${res.statusCode}`));
        return;
      }
      const data = [];
      res.on('data', chunk => data.push(chunk));
      res.on('end', () => resolve(Buffer.concat(data)));
    }).on('error', reject);
  });
}

const folders = [
  'store',
  'products/shirts',
  'products/tshirts',
  'products/streetwear',
  'products/footwear'
];

async function main() {
  console.log('Fetching URL...');
  const html = await fetchHTML(url);
  let imageUrls = extractImageUrls(html);

  console.log(`Found ${imageUrls.length} original image URLs.`);
  
  // Create folders
  const baseDir = path.join(process.cwd(), 'public', 'images');
  for (const folder of folders) {
    await fs.mkdir(path.join(baseDir, folder), { recursive: true });
  }

  const targets = [
    { dir: 'store', prefix: 'exterior', count: 1, type: '16:9' },
    { dir: 'store', prefix: 'interior', count: 2, type: '16:9' },
    { dir: 'products/shirts', prefix: 'grey-shirt', count: 3, type: '1:1' },
    { dir: 'products/tshirts', prefix: 'grey-tshirt-oversize', count: 4, type: '1:1' },
    { dir: 'products/streetwear', prefix: 'grey-streetwear', count: 3, type: '1:1' },
    { dir: 'products/footwear', prefix: 'grey-sneaker', count: 2, type: '1:1' }
  ];

  let downloadedCount = 0;
  for (const target of targets) {
    for (let i = 1; i <= target.count; i++) {
      if (imageUrls.length === 0) break;
      const tUrl = imageUrls.pop();
      try {
        console.log(`Downloading ${tUrl}`);
        const buffer = await downloadImage(tUrl);
        const outPath = path.join(baseDir, target.dir, `${target.prefix}-${String(i).padStart(2, '0')}.webp`);
        
        let sharpInst = sharp(buffer)
          .webp({ quality: 90, effort: 6 }); // WebP high quality, NO .normalize() to maintain natural light

        if (target.type === '1:1') {
          // Add consistent padding instead of cropping detail!
          sharpInst = sharpInst.resize(800, 800, { fit: 'contain', background: { r: 245, g: 245, b: 245, alpha: 1 } });
        } else if (target.type === '16:9') {
          sharpInst = sharpInst.resize(1280, 720, { fit: 'contain', background: { r: 10, g: 10, b: 10, alpha: 1 } });
        }

        await sharpInst.toFile(outPath);
        console.log(`Saved pristine image: ${outPath}`);
        downloadedCount++;
      } catch (err) {
        console.error(`Error processing ${tUrl}:`, err.message);
      }
    }
  }
  console.log(`Finished processing ${downloadedCount} real images without AI alterations.`);
}

main().catch(console.error);
