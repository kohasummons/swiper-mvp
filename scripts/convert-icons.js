const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const iconsDir = path.join(__dirname, '../public/icons');
const sizes = [72, 96, 128, 144, 152, 192, 384, 512];

async function convertIcons() {
  for (const size of sizes) {
    const svgPath = path.join(iconsDir, `icon-${size}.svg`);
    const pngPath = path.join(iconsDir, `icon-${size}.png`);
    
    if (fs.existsSync(svgPath)) {
      await sharp(svgPath)
        .resize(size, size)
        .png()
        .toFile(pngPath);
      console.log(`✅ Created: icon-${size}.png`);
    }
  }
  
  // Also create apple-touch-icon
  const appleTouchPath = path.join(__dirname, '../public/apple-touch-icon.png');
  await sharp(path.join(iconsDir, 'icon-192.svg'))
    .resize(180, 180)
    .png()
    .toFile(appleTouchPath);
  console.log('✅ Created: apple-touch-icon.png');
  
  // Create favicon
  const faviconPath = path.join(__dirname, '../public/favicon.ico');
  await sharp(path.join(iconsDir, 'icon-72.svg'))
    .resize(32, 32)
    .png()
    .toFile(faviconPath.replace('.ico', '.png'));
  console.log('✅ Created: favicon.png');
}

convertIcons().catch(console.error);
