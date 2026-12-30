import * as THREE from 'three';

/**
 * Generates procedural CanvasTextures for the interactive King Travel 3D globe
 * with zero external network dependencies.
 */
export interface GlobeTextures {
  colorMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  contactShadow: THREE.CanvasTexture;
  dispose: () => void;
}

// Simplified stylized continent polygons in [lng, lat] degrees so the globe
// unmistakably features Southeast Asia, Vietnam, Thailand, Malaysia, East Asia,
// Europe, Africa, Americas, and Australia centered right on our tour region.
const CONTINENT_POLYGONS: Array<Array<[number, number]>> = [
  // Mainland Eurasia (simplified clean silhouette)
  [
    [-10, 36], [-9, 43], [-2, 48], [6, 54], [14, 58], [26, 66], [42, 68],
    [68, 70], [105, 72], [140, 68], [168, 64], [160, 52], [144, 48],
    [136, 40], [128, 35], [122, 31], [120, 24], [114, 22], [108, 21.5],
    [106, 18], [109, 13], [107, 10.2], [104.5, 10.5], [102, 12],
    [100.2, 13.5], [100.5, 7], [103.8, 1.3], [102.2, 2.5], [99.5, 6],
    [98, 15], [95, 17], [90, 22], [84, 16], [77, 8], [72, 19], [66, 25],
    [58, 22], [44, 13], [38, 22], [35, 31], [27, 37], [18, 40], [10, 44],
    [3, 42], [-5, 36],
  ],
  // Phu Quoc & islands hint
  [[103.8, 10.5], [104.1, 10.4], [104.05, 9.9], [103.8, 10.1]],
  // Sumatra
  [[95.5, 5.5], [98.5, 3.5], [102.5, -1.5], [105.5, -5.8], [103.5, -5.5], [99.5, -0.5], [95.2, 3.8]],
  // Java
  [[105.8, -6.2], [114.2, -8.2], [113.8, -8.8], [106.0, -7.1]],
  // Borneo
  [[109.2, 1.5], [115.2, 5.2], [118.8, 4.5], [116.5, -3.5], [111.0, -3.2], [108.8, -1.0]],
  // Philippines
  [[120.0, 18.2], [122.8, 16.5], [124.2, 12.2], [126.2, 7.2], [123.5, 6.8], [121.0, 14.0]],
  // Japan
  [[130.5, 31.2], [136.5, 35.2], [140.5, 36.2], [141.8, 40.5], [144.8, 43.8], [142.0, 44.5], [139.0, 39.2], [134.5, 34.0], [129.8, 32.8]],
  // Taiwan
  [[120.2, 22.0], [121.6, 25.1], [121.9, 24.5], [120.8, 22.0]],
  // Sri Lanka
  [[79.8, 9.7], [81.8, 7.5], [80.5, 5.9], [79.6, 7.8]],
  // UK & Ireland
  [[-5.5, 50.2], [1.5, 51.3], [-1.8, 57.8], [-5.2, 58.2], [-6.2, 53.5]],
  // Australia
  [
    [114, -22], [123, -17], [131, -12], [137, -14], [142, -11], [149, -20],
    [153.5, -28], [149, -37], [141, -38], [132, -32], [123, -34], [115, -34],
  ],
  // New Zealand
  [[167, -45.5], [174, -40], [178, -36], [174, -35], [171, -41.5], [166.5, -46]],
  // Africa
  [
    [-16, 15], [-10, 32], [10, 36], [32, 31], [43, 12], [51, 11], [41, -5],
    [35, -24], [26, -33], [18, -34], [12, -16], [9, 4], [-8, 5],
  ],
  // Madagascar
  [[44, -25], [47.5, -24], [50, -14], [49, -12], [44.5, -18]],
  // North America
  [
    [-166, 65], [-140, 70], [-96, 68], [-64, 58], [-55, 48], [-70, 42],
    [-80, 26], [-85, 29], [-96, 26], [-89, 20], [-82, 9], [-92, 14],
    [-106, 20], [-116, 32], [-125, 48], [-140, 59], [-164, 55],
  ],
  // South America
  [
    [-78, 9], [-62, 10], [-48, -1], [-35, -8], [-40, -22], [-54, -34],
    [-68, -54], [-74, -46], [-72, -18], [-80, -4],
  ],
  // Greenland
  [[-52, 60], [-20, 71], [-22, 81], [-58, 80], [-68, 76]],
];

function drawContinents(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  fillStyle: string | CanvasGradient,
  strokeStyle?: string,
  lineWidth = 1.5,
) {
  ctx.fillStyle = fillStyle;
  if (strokeStyle) {
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = lineWidth;
    ctx.lineJoin = 'round';
  }

  for (const poly of CONTINENT_POLYGONS) {
    ctx.beginPath();
    poly.forEach(([lng, lat], i) => {
      const x = ((lng + 180) / 360) * w;
      const y = ((90 - lat) / 180) * h;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fill();
    if (strokeStyle) ctx.stroke();
  }
}

export function createGlobeTextures(maxAnisotropy: number): GlobeTextures {
  const width = 2048;
  const height = 1024;

  // 1. Albedo Color Map (SRGBColorSpace)
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = width;
  colorCanvas.height = height;
  const cCtx = colorCanvas.getContext('2d')!;

  const oceanGrad = cCtx.createLinearGradient(0, 0, 0, height);
  oceanGrad.addColorStop(0.0, '#D4ECFB');
  oceanGrad.addColorStop(0.18, '#62B6E8');
  oceanGrad.addColorStop(0.5, '#1D84C8');
  oceanGrad.addColorStop(0.82, '#62B6E8');
  oceanGrad.addColorStop(1.0, '#D4ECFB');
  cCtx.fillStyle = oceanGrad;
  cCtx.fillRect(0, 0, width, height);

  // Subtle turquoise shallow-water coastal glow around continents
  cCtx.save();
  cCtx.filter = 'blur(18px)';
  drawContinents(cCtx, width, height, 'rgba(72, 212, 206, 0.42)');
  cCtx.restore();

  // Crisp subtle lat/lng graticule lines
  cCtx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  cCtx.lineWidth = 1;
  for (let lng = -150; lng <= 180; lng += 30) {
    const x = ((lng + 180) / 360) * width;
    cCtx.beginPath();
    cCtx.moveTo(x, 0);
    cCtx.lineTo(x, height);
    cCtx.stroke();
  }
  for (let lat = -60; lat <= 60; lat += 30) {
    const y = ((90 - lat) / 180) * height;
    cCtx.beginPath();
    cCtx.moveTo(0, y);
    cCtx.lineTo(width, y);
    cCtx.stroke();
  }

  // Soft sunlit emerald-jade land gradient
  const landGrad = cCtx.createLinearGradient(0, height * 0.1, 0, height * 0.85);
  landGrad.addColorStop(0.0, '#E8F3EE');
  landGrad.addColorStop(0.28, '#5CC48B');
  landGrad.addColorStop(0.52, '#24A868');
  landGrad.addColorStop(0.75, '#68CA8C');
  landGrad.addColorStop(1.0, '#DCEEE4');
  drawContinents(cCtx, width, height, landGrad, '#F2F9F4', 2.4);

  // Polar subtle snow caps
  const poleGrad = cCtx.createLinearGradient(0, 0, 0, 90);
  poleGrad.addColorStop(0, 'rgba(255,255,255,0.85)');
  poleGrad.addColorStop(1, 'rgba(255,255,255,0)');
  cCtx.fillStyle = poleGrad;
  cCtx.fillRect(0, 0, width, 90);

  const southPoleGrad = cCtx.createLinearGradient(0, height - 105, 0, height);
  southPoleGrad.addColorStop(0, 'rgba(255,255,255,0)');
  southPoleGrad.addColorStop(1, 'rgba(255,255,255,0.92)');
  cCtx.fillStyle = southPoleGrad;
  cCtx.fillRect(0, height - 105, width, 105);

  const colorMap = new THREE.CanvasTexture(colorCanvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.anisotropy = maxAnisotropy;
  colorMap.wrapS = THREE.RepeatWrapping;
  colorMap.wrapT = THREE.ClampToEdgeWrapping;

  // 2. Bump Map (Linear space)
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = 1024;
  bumpCanvas.height = 512;
  const bCtx = bumpCanvas.getContext('2d')!;
  bCtx.fillStyle = '#303030';
  bCtx.fillRect(0, 0, 1024, 512);
  bCtx.save();
  bCtx.filter = 'blur(4px)';
  drawContinents(bCtx, 1024, 512, '#B8B8B8');
  bCtx.restore();
  drawContinents(bCtx, 1024, 512, '#E2E2E2');

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.colorSpace = THREE.NoColorSpace;
  bumpMap.anisotropy = maxAnisotropy;
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.ClampToEdgeWrapping;

  // 3. Roughness Map (Ocean glossy ~0.26, Land matte ~0.82)
  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = 1024;
  roughCanvas.height = 512;
  const rCtx = roughCanvas.getContext('2d')!;
  rCtx.fillStyle = '#424242'; // Ocean smooth
  rCtx.fillRect(0, 0, 1024, 512);
  drawContinents(rCtx, 1024, 512, '#D4D4D4'); // Land matte

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.colorSpace = THREE.NoColorSpace;
  roughnessMap.anisotropy = maxAnisotropy;
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.ClampToEdgeWrapping;

  // 4. Radial Contact Shadow
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = 256;
  shadowCanvas.height = 256;
  const sCtx = shadowCanvas.getContext('2d')!;
  const rad = sCtx.createRadialGradient(128, 128, 10, 128, 128, 122);
  rad.addColorStop(0.0, 'rgba(2, 22, 24, 0.42)');
  rad.addColorStop(0.45, 'rgba(6, 59, 64, 0.22)');
  rad.addColorStop(1.0, 'rgba(6, 59, 64, 0.0)');
  sCtx.fillStyle = rad;
  sCtx.fillRect(0, 0, 256, 256);

  const contactShadow = new THREE.CanvasTexture(shadowCanvas);
  contactShadow.colorSpace = THREE.SRGBColorSpace;

  return {
    colorMap,
    bumpMap,
    roughnessMap,
    contactShadow,
    dispose: () => {
      colorMap.dispose();
      bumpMap.dispose();
      roughnessMap.dispose();
      contactShadow.dispose();
    },
  };
}
