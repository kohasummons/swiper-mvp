// Simple script to generate PWA icons
// Run with: node scripts/generate-icons.js

const fs = require('fs');
const path = require('path');

const sizes = [72, 96, 128, 144, 152, 192, 384, 512];
const iconsDir = path.join(__dirname, '../public/icons');

// Ensure icons directory exists
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true });
}

// Generate SVG icon
function generateSvg(size) {
  const padding = size * 0.15;
  const heartSize = size - padding * 2;
  
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#7c3aed"/>
      <stop offset="100%" style="stop-color:#ec4899"/>
    </linearGradient>
  </defs>
  <rect width="${size}" height="${size}" rx="${size * 0.2}" fill="url(#bg)"/>
  <g transform="translate(${padding}, ${padding + heartSize * 0.05})">
    <path 
      d="M${heartSize/2} ${heartSize * 0.85}
         L${heartSize * 0.1} ${heartSize * 0.4}
         A${heartSize * 0.25} ${heartSize * 0.25} 0 0 1 ${heartSize * 0.35} ${heartSize * 0.15}
         A${heartSize * 0.25} ${heartSize * 0.25} 0 0 1 ${heartSize/2} ${heartSize * 0.3}
         A${heartSize * 0.25} ${heartSize * 0.25} 0 0 1 ${heartSize * 0.65} ${heartSize * 0.15}
         A${heartSize * 0.25} ${heartSize * 0.25} 0 0 1 ${heartSize * 0.9} ${heartSize * 0.4}
         Z" 
      fill="white"
      opacity="0.95"
    />
  </g>
</svg>`;
}

// Write SVG files (can be converted to PNG with tools like sharp or online converters)
sizes.forEach(size => {
  const svg = generateSvg(size);
  const svgPath = path.join(iconsDir, `icon-${size}.svg`);
  fs.writeFileSync(svgPath, svg);
  console.log(`Created: ${svgPath}`);
});

console.log('\n✅ SVG icons generated!');
console.log('📝 To convert to PNG, you can use:');
console.log('   - Online: https://svgtopng.com/');
console.log('   - CLI: npx sharp-cli -i public/icons/*.svg -o public/icons/ -f png');
console.log('   - Or install sharp: npm i -D sharp && node scripts/convert-icons.js');
