import fs from 'fs/promises';
import path from 'path';
import sharp from 'sharp';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const assetsDir = path.join(__dirname, '..', 'src', 'assets');

const imageConfigs = [
  { file: 'hero.jpg', maxWidth: 1920, quality: 80 },
  { file: 'hero2.jpg', maxWidth: 1920, quality: 80 },
  { file: 'hero3.jpg', maxWidth: 1920, quality: 80 },
  { file: 'about.jpg', maxWidth: 800, quality: 80 },
  { file: 'service1.jpg', maxWidth: 800, quality: 80 },
  { file: 'service2.jpg', maxWidth: 800, quality: 80 },
  { file: 'profile1.jpg', maxWidth: 300, quality: 80 },
  { file: 'profile2.jpg', maxWidth: 300, quality: 80 },
  { file: 'profile3.jpg', maxWidth: 300, quality: 80 },
  { file: 'tennis-court.png', maxWidth: 100, quality: 80 },
];

async function optimizeImages() {
  console.log('Optimizing images...');

  for (const config of imageConfigs) {
    const inputPath = path.join(assetsDir, config.file);
    const parsedPath = path.parse(inputPath);
    const outputPath = path.join(assetsDir, `${parsedPath.name}.webp`);

    try {
      const stats = await fs.stat(inputPath);
      const inputSize = stats.size;

      await sharp(inputPath)
        .resize(config.maxWidth, null, { withoutEnlargement: true })
        .webp({ quality: config.quality })
        .toFile(outputPath);

      const outputSize = (await fs.stat(outputPath)).size;
      const reduction = ((1 - outputSize / inputSize) * 100).toFixed(1);

      console.log(
        `${config.file}: ${(inputSize / 1024 / 1024).toFixed(1)}MB → ${(outputSize / 1024).toFixed(0)}KB (${reduction}% smaller, saved as WebP)`
      );

      // Delete original
      await fs.unlink(inputPath);
    } catch (err) {
      if (err.code === 'ENOENT') {
        console.log(`Skipping ${config.file} (not found)`);
      } else {
        console.error(`Error processing ${config.file}:`, err);
      }
    }
  }

  console.log('\nOptimization complete!');
}

optimizeImages();
