const fs = require('fs');
const path = require('path');

// Color palettes based on moods
const moodColors = {
  // Calm/Peaceful
  peaceful: ['#E8F4FD', '#B8D4E8', '#7EB6D8', '#4A90B8'],
  calm: ['#E6F2E8', '#B8D9BE', '#8BC094', '#5EA86A'],
  dreamy: ['#F0E6F6', '#D4B8E8', '#B88AD4', '#9C5CB8'],
  gentle: ['#FFF5E6', '#FFE4B8', '#FFD38A', '#FFC25C'],

  // Happy/Bright
  cheerful: ['#FFF9E6', '#FFEB99', '#FFDD4D', '#FFCF00'],
  joyful: ['#FFF0E6', '#FFD4B8', '#FFB88A', '#FF9C5C'],
  playful: ['#E6FFF0', '#B8FFD4', '#8AFFB8', '#5CFF9C'],
  bright: ['#FFFCE6', '#FFF5B8', '#FFEE8A', '#FFE75C'],

  // Dramatic/Powerful
  dramatic: ['#F5E6E6', '#E8B8B8', '#D88A8A', '#C85C5C'],
  powerful: ['#E6E6F5', '#B8B8E8', '#8A8AD8', '#5C5CC8'],
  exciting: ['#FFE6F0', '#FFB8D4', '#FF8AB8', '#FF5C9C'],

  // Nature
  flowing: ['#E6F5F5', '#B8E8E8', '#8AD8D8', '#5CC8C8'],
  nature: ['#E8F5E6', '#BEE8B8', '#94D88A', '#6AC85C'],
  morning: ['#FFF5E6', '#FFE8CC', '#FFDBB3', '#FFCE99'],

  // Mysterious/Magical
  mysterious: ['#E6E6F0', '#C4C4E0', '#A2A2D0', '#8080C0'],
  magical: ['#F0E6F5', '#DCC4E8', '#C8A2DB', '#B480CE'],

  // Dancing
  dancing: ['#FFE6EB', '#FFC4D4', '#FFA2BD', '#FF80A6'],
  graceful: ['#F5E6F0', '#E8C4DC', '#DBA2C8', '#CE80B4'],
  elegant: ['#F0F0F5', '#DCDCE8', '#C8C8DB', '#B4B4CE'],

  // Default
  default: ['#F5F5F5', '#E0E0E0', '#CCCCCC', '#B8B8B8']
};

// Shape generators for different moods
function generateCircles(colors, count = 5) {
  let shapes = '';
  for (let i = 0; i < count; i++) {
    const cx = 50 + (Math.random() - 0.5) * 60;
    const cy = 50 + (Math.random() - 0.5) * 60;
    const r = 15 + Math.random() * 25;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const opacity = 0.4 + Math.random() * 0.4;
    shapes += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}" opacity="${opacity}"/>`;
  }
  return shapes;
}

function generateWaves(colors) {
  let shapes = '';
  for (let i = 0; i < 4; i++) {
    const y = 20 + i * 20;
    const color = colors[i % colors.length];
    shapes += `<path d="M0,${y} Q25,${y-10} 50,${y} T100,${y}" fill="none" stroke="${color}" stroke-width="8" opacity="0.6"/>`;
  }
  return shapes;
}

function generateStars(colors, count = 6) {
  let shapes = '';
  for (let i = 0; i < count; i++) {
    const cx = 10 + Math.random() * 80;
    const cy = 10 + Math.random() * 80;
    const size = 3 + Math.random() * 8;
    const color = colors[Math.floor(Math.random() * colors.length)];
    shapes += `<polygon points="${cx},${cy-size} ${cx+size*0.3},${cy-size*0.3} ${cx+size},${cy} ${cx+size*0.3},${cy+size*0.3} ${cx},${cy+size} ${cx-size*0.3},${cy+size*0.3} ${cx-size},${cy} ${cx-size*0.3},${cy-size*0.3}" fill="${color}" opacity="0.7"/>`;
  }
  return shapes;
}

function generateMoon(colors) {
  return `
    <circle cx="70" cy="30" r="25" fill="${colors[2]}" opacity="0.9"/>
    <circle cx="80" cy="25" r="20" fill="${colors[0]}"/>
    ${generateStars(colors, 8)}
  `;
}

function generateFlowers(colors, count = 4) {
  let shapes = '';
  for (let i = 0; i < count; i++) {
    const cx = 20 + Math.random() * 60;
    const cy = 30 + Math.random() * 50;
    const size = 8 + Math.random() * 10;
    const color = colors[Math.floor(Math.random() * colors.length)];
    // Petals
    for (let p = 0; p < 5; p++) {
      const angle = (p * 72) * Math.PI / 180;
      const px = cx + Math.cos(angle) * size;
      const py = cy + Math.sin(angle) * size;
      shapes += `<ellipse cx="${px}" cy="${py}" rx="${size*0.6}" ry="${size*0.3}" fill="${color}" opacity="0.7" transform="rotate(${p*72} ${px} ${py})"/>`;
    }
    shapes += `<circle cx="${cx}" cy="${cy}" r="${size*0.3}" fill="${colors[0]}" opacity="0.9"/>`;
  }
  return shapes;
}

function generateAbstractShapes(colors, seed) {
  let shapes = '';
  const random = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };

  for (let i = 0; i < 6; i++) {
    const shapeType = Math.floor(random() * 3);
    const x = random() * 80 + 10;
    const y = random() * 80 + 10;
    const size = random() * 30 + 15;
    const color = colors[Math.floor(random() * colors.length)];
    const opacity = 0.3 + random() * 0.5;
    const rotation = random() * 360;

    if (shapeType === 0) {
      shapes += `<circle cx="${x}" cy="${y}" r="${size/2}" fill="${color}" opacity="${opacity}"/>`;
    } else if (shapeType === 1) {
      shapes += `<rect x="${x-size/2}" y="${y-size/2}" width="${size}" height="${size}" rx="${size*0.2}" fill="${color}" opacity="${opacity}" transform="rotate(${rotation} ${x} ${y})"/>`;
    } else {
      shapes += `<ellipse cx="${x}" cy="${y}" rx="${size/2}" ry="${size/3}" fill="${color}" opacity="${opacity}" transform="rotate(${rotation} ${x} ${y})"/>`;
    }
  }
  return shapes;
}

// Generate SVG for a piece
function generateCover(piece) {
  const moodTag = piece.moodTags[0] || 'default';
  const colors = moodColors[moodTag] || moodColors.default;
  const bgColor = colors[0];

  // Create seed from id for consistent randomness
  let seed = 0;
  for (let i = 0; i < piece.id.length; i++) {
    seed += piece.id.charCodeAt(i);
  }

  let shapes;
  const title = piece.title.en.toLowerCase();

  // Special handling based on title keywords
  if (title.includes('moon') || title.includes('night') || title.includes('nocturne') || title.includes('clair de lune')) {
    shapes = generateMoon(colors);
  } else if (title.includes('waltz') || title.includes('dance') || title.includes('ballet')) {
    shapes = generateCircles(colors, 7);
  } else if (title.includes('spring') || title.includes('flower') || title.includes('garden')) {
    shapes = generateFlowers(colors, 5);
  } else if (title.includes('water') || title.includes('wave') || title.includes('stream') || title.includes('rain')) {
    shapes = generateWaves(colors);
  } else if (title.includes('star') || title.includes('twinkle')) {
    shapes = generateStars(colors, 10);
  } else {
    shapes = generateAbstractShapes(colors, seed);
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="400" height="400">
  <defs>
    <linearGradient id="bg-${piece.id}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${colors[0]}"/>
      <stop offset="100%" style="stop-color:${colors[1]}"/>
    </linearGradient>
  </defs>
  <rect width="100" height="100" fill="url(#bg-${piece.id})"/>
  ${shapes}
</svg>`;

  return svg;
}

// Main execution
const musicDataPath = path.join(__dirname, '../lib/musicData.ts');
const coversDir = path.join(__dirname, '../public/covers');

// Read musicData.ts and extract pieces
const musicDataContent = fs.readFileSync(musicDataPath, 'utf8');

// Extract piece objects using regex
const pieceRegex = /\{\s*id:\s*"([^"]+)"[^}]+composer:\s*\{[^}]+\}[^}]+title:\s*\{\s*en:\s*"([^"]+)"[^}]+\}[^}]+moodTags:\s*\[([^\]]+)\]/g;

const pieces = [];
let match;
while ((match = pieceRegex.exec(musicDataContent)) !== null) {
  const moodTags = match[3].split(',').map(t => t.trim().replace(/"/g, ''));
  pieces.push({
    id: match[1],
    title: { en: match[2] },
    moodTags: moodTags
  });
}

console.log(`Found ${pieces.length} pieces`);

// Generate covers
pieces.forEach((piece, index) => {
  const svg = generateCover(piece);
  const filename = `${piece.id}.svg`;
  const filepath = path.join(coversDir, filename);
  fs.writeFileSync(filepath, svg);
  console.log(`Generated: ${filename}`);
});

console.log(`\nGenerated ${pieces.length} cover images in ${coversDir}`);
