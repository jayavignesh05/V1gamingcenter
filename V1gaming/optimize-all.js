const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const targetDir = path.join(__dirname, 'public', 'images');

async function processDir(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      // Skip already optimized gallery folder
      if (entry.name !== 'gallary_webp') {
        await processDir(fullPath);
      }
    } else {
      const ext = path.extname(entry.name).toLowerCase();
      if (ext === '.jpg' || ext === '.jpeg' || ext === '.png') {
        const stats = fs.statSync(fullPath);
        // Skip already small files (< 5KB) to avoid redundant conversion
        if (stats.size > 5 * 1024) {
          const dirName = path.dirname(fullPath);
          const baseName = path.basename(entry.name, ext);
          const outputPath = path.join(dirName, `${baseName}.webp`);
          
          console.log(`Optimizing ${fullPath} (${(stats.size / 1024 / 1024).toFixed(2)} MB)...`);
          try {
            await sharp(fullPath)
              .rotate()
              .resize(1920, 1920, { fit: 'inside', withoutEnlargement: true })
              .webp({ quality: 80 })
              .toFile(outputPath);
            
            const newStats = fs.statSync(outputPath);
            console.log(`Saved: ${outputPath} (${(newStats.size / 1024).toFixed(1)} KB) - Saved ${((1 - newStats.size / stats.size) * 100).toFixed(1)}%`);
          } catch (e) {
            console.error(`Error optimizing ${fullPath}:`, e);
          }
        }
      }
    }
  }
}

console.log(`Starting image optimization recursively in: ${targetDir}`);
processDir(targetDir).then(() => {
  console.log("Image optimization process complete!");
});
