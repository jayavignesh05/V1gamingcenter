const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputDir = path.join(__dirname, 'public', 'images', 'gallary');
const outputDir = path.join(__dirname, 'public', 'images', 'gallary_webp');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

fs.readdir(inputDir, async (err, files) => {
  if (err) throw err;
  
  for (const file of files) {
    if (file.toLowerCase().endsWith('.jpg') || file.toLowerCase().endsWith('.png') || file.toLowerCase().endsWith('.jpeg')) {
      const inputPath = path.join(inputDir, file);
      const filenameWithoutExt = path.parse(file).name;
      const outputPath = path.join(outputDir, `${filenameWithoutExt}.webp`);
      
      console.log(`Optimizing ${file}...`);
      try {
        await sharp(inputPath)
          .rotate()
          .resize(1920, 1920, { fit: 'inside', withoutEnlargement: true })
          .webp({ quality: 80 })
          .toFile(outputPath);
        console.log(`Done: ${outputPath}`);
      } catch (e) {
        console.error(`Error optimizing ${file}:`, e);
      }
    }
  }
  console.log('All images optimized!');
});
