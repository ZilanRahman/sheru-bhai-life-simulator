import * as THREE from '../vendor/three.module.min.js';

function makeCanvas(w, h, drawFn) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  drawFn(ctx, w, h);
  return c;
}

function makeRepeatTexture(canvas, rx = 1, ry = 1, srgb = true) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(rx, ry);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Generates a realistic outdoor tropical sky + sun + warm ground reflection cubemap
 * so metallic gold, car paint, water, and glass windows reflect the world realistically.
 */
export function createTropicalEnvMap(renderer) {
  const canvas = makeCanvas(512, 256, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0.0, '#1a5cc4');
    grad.addColorStop(0.32, '#5fb6ff');
    grad.addColorStop(0.49, '#fff1cf');
    grad.addColorStop(0.51, '#d8c398');
    grad.addColorStop(0.75, '#59744d');
    grad.addColorStop(1.0, '#2a372a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Bright sun highlight in reflection map
    const sunGrad = ctx.createRadialGradient(w * 0.72, h * 0.25, 2, w * 0.72, h * 0.25, 58);
    sunGrad.addColorStop(0, 'rgba(255, 252, 230, 1)');
    sunGrad.addColorStop(0.35, 'rgba(255, 232, 165, 0.75)');
    sunGrad.addColorStop(1, 'rgba(255, 232, 165, 0)');
    ctx.fillStyle = sunGrad;
    ctx.fillRect(0, 0, w, h);
  });

  const equirect = new THREE.CanvasTexture(canvas);
  equirect.mapping = THREE.EquirectangularReflectionMapping;
  equirect.colorSpace = THREE.SRGBColorSpace;

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const envRT = pmrem.fromEquirectangular(equirect);
  equirect.dispose();
  pmrem.dispose();
  return envRT.texture;
}

export function createMarbleTexture(rx = 4, ry = 4) {
  const c = makeCanvas(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#f6f4ef';
    ctx.fillRect(0, 0, w, h);

    // Subtle warm/cool mineral patches
    for (let i = 0; i < 45; i++) {
      const gx = Math.random() * w;
      const gy = Math.random() * h;
      const rad = 40 + Math.random() * 90;
      const g = ctx.createRadialGradient(gx, gy, 4, gx, gy, rad);
      g.addColorStop(0, 'rgba(225, 220, 210, 0.18)');
      g.addColorStop(1, 'rgba(225, 220, 210, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }

    // Organic marble veins
    for (let v = 0; v < 22; v++) {
      ctx.beginPath();
      let x = Math.random() * w;
      let y = Math.random() * h;
      ctx.moveTo(x, y);
      for (let s = 0; s < 14; s++) {
        x += (Math.random() - 0.35) * 42;
        y += (Math.random() - 0.35) * 42;
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle = v % 3 === 0 ? 'rgba(180, 162, 130, 0.24)' : 'rgba(148, 152, 162, 0.22)';
      ctx.lineWidth = 0.8 + Math.random() * 2.2;
      ctx.stroke();
    }

    // Subtle tile grout lines
    ctx.strokeStyle = 'rgba(195, 190, 180, 0.28)';
    ctx.lineWidth = 1.5;
    for (let i = 128; i < w; i += 128) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, h); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(w, i); ctx.stroke();
    }
  });
  return makeRepeatTexture(c, rx, ry, true);
}

export function createAsphaltTexture(rx = 2, ry = 12) {
  const c = makeCanvas(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#252932';
    ctx.fillRect(0, 0, w, h);
    const img = ctx.getImageData(0, 0, w, h);
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      const n = (Math.random() - 0.5) * 26;
      d[i] = Math.max(0, Math.min(255, d[i] + n));
      d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n));
      d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n));
    }
    ctx.putImageData(img, 0, 0);
  });
  return makeRepeatTexture(c, rx, ry, true);
}

export function createTerrainDetailTexture(rx = 26, ry = 26) {
  const c = makeCanvas(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#d8d8d8';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 3200; i++) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      const shade = 185 + Math.floor(Math.random() * 65);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(x, y, 2, 2);
    }
  });
  return makeRepeatTexture(c, rx, ry, true);
}

export function createWaterBumpTexture(rx = 16, ry = 28) {
  const c = makeCanvas(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 160; i++) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      const rw = 16 + Math.random() * 34;
      const rh = 6 + Math.random() * 14;
      const g = ctx.createRadialGradient(x, y, 1, x, y, rw);
      const bright = Math.random() > 0.5 ? 215 : 45;
      g.addColorStop(0, `rgba(${bright},${bright},${bright},0.35)`);
      g.addColorStop(1, 'rgba(128,128,128,0)');
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(1, rh / rw);
      ctx.translate(-x, -y);
      ctx.fillStyle = g;
      ctx.fillRect(x - rw, y - rw, rw * 2, rw * 2);
      ctx.restore();
    }
  });
  return makeRepeatTexture(c, rx, ry, false);
}

export function createBuildingFacadeTexture(baseHex, accentHex, windowsX = 6, windowsY = 12) {
  const c = makeCanvas(256, 512, (ctx, w, h) => {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, w, h);

    // Subtle concrete/stucco grain
    for (let i = 0; i < 1400; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.035)';
      ctx.fillRect(Math.random() * w, Math.random() * h, 3, 3);
    }

    const padX = 16;
    const padY = 18;
    const cellW = (w - padX * 2) / windowsX;
    const cellH = (h - padY * 2) / windowsY;

    for (let r = 0; r < windowsY; r++) {
      for (let col = 0; col < windowsX; col++) {
        const wx = padX + col * cellW + 4;
        const wy = padY + r * cellH + 5;
        const ww = cellW - 8;
        const wh = cellH - 10;

        // Window frame
        ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
        ctx.fillRect(wx - 1.5, wy - 1.5, ww + 3, wh + 3);

        // Reflective glass gradient
        const wg = ctx.createLinearGradient(wx, wy, wx + ww, wy + wh);
        const lit = Math.random() > 0.72;
        if (lit) {
          wg.addColorStop(0, '#475569');
          wg.addColorStop(0.5, '#93c5fd');
          wg.addColorStop(1, '#fde68a');
        } else {
          wg.addColorStop(0, '#0f172a');
          wg.addColorStop(0.6, '#1e3a5f');
          wg.addColorStop(1, '#38bdf8');
        }
        ctx.fillStyle = wg;
        ctx.fillRect(wx, wy, ww, wh);
      }
      // Subtle floor trim
      ctx.fillStyle = accentHex;
      ctx.globalAlpha = 0.28;
      ctx.fillRect(0, padY + r * cellH, w, 2);
      ctx.globalAlpha = 1;
    }
  });
  return makeRepeatTexture(c, 1, 1, true);
}

export function createFurTexture(baseHex = '#f5f2eb') {
  const c = makeCanvas(256, 256, (ctx, w, h) => {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 4200; i++) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      ctx.strokeStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.22)' : 'rgba(175,165,148,0.18)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + (Math.random() - 0.5) * 3, y + 4 + Math.random() * 5);
      ctx.stroke();
    }
  });
  return makeRepeatTexture(c, 2, 2, true);
}

export function createGoldEmbroideryTexture() {
  const c = makeCanvas(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#e5b83b';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#fff3b8';
    ctx.lineWidth = 3;
    for (let y = 16; y < h; y += 32) {
      for (let x = 16; x < w; x += 32) {
        ctx.beginPath();
        ctx.arc(x, y, 10, 0, Math.PI * 1.5);
        ctx.stroke();
      }
    }
  });
  return makeRepeatTexture(c, 2, 2, true);
}
