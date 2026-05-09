import { palette } from './palette';

export const MAX = 8;

export interface JarStar {
  id: number;
  x: number;
  y: number;
  size: number;
  paletteIdx: number;
  hasRays: boolean;
}

export function generateJarStar(idx: number): JarStar {
  const size = idx < 3 ? 10 + Math.random() * 7 : 7 + Math.random() * 9;
  const col = idx % 3;
  const row = Math.floor(idx / 3);
  const baseX = 18 + col * 32 + (Math.random() - 0.5) * 18;
  const baseY = 78 - row * 28 + (Math.random() - 0.5) * 14;
  const x = Math.max(8, Math.min(88, baseX));
  const y = Math.max(6, Math.min(90, baseY));
  return { id: idx, x, y, size, paletteIdx: idx % palette.length, hasRays: size > 11 };
}

export const STATE_LABELS = [
  'รอดื่มน้ำสักแก้วสิ…',
  'ดาวแรกแล้ว ✦ ต่อไปเลย',
  'สองดาวส่องแสง',
  'กลุ่มดาวกำลังก่อตัว',
  'เนบิวลากำลังก่อรูป ✦✦',
  'จักรวาลกำลังกระเพื่อม…',
  'เกือบถึงแล้ว ซูเปอร์สตาร์',
  'อีกดาวเดียว ✦ ให้มันเป็นกาแล็กซี่',
  '',
];

export function getJarVisuals(count: number) {
  if (count === 0) {
    return {
      auraBackground: 'radial-gradient(ellipse, rgba(120,80,255,0.1) 0%, transparent 70%)',
      glassBoxShadow: '',
      nebulaOn: false,
      galaxyOn: false,
    };
  }
  if (count <= 3) {
    return {
      auraBackground: 'radial-gradient(ellipse, rgba(155,114,255,0.18) 0%, transparent 70%)',
      glassBoxShadow: '0 0 20px rgba(155,114,255,0.18), inset 0 0 30px rgba(155,114,255,0.06)',
      nebulaOn: false,
      galaxyOn: false,
    };
  }
  if (count <= 7) {
    return {
      auraBackground: 'radial-gradient(ellipse, rgba(200,80,192,0.28) 0%, transparent 70%)',
      glassBoxShadow: '0 0 35px rgba(200,80,192,0.28), inset 0 0 45px rgba(224,64,251,0.1)',
      nebulaOn: true,
      galaxyOn: false,
    };
  }
  return {
    auraBackground:
      'radial-gradient(ellipse, rgba(190,130,255,0.42) 0%, rgba(224,64,251,0.22) 50%, transparent 80%)',
    glassBoxShadow:
      '0 0 55px rgba(190,130,255,0.45), 0 0 110px rgba(200,80,192,0.22), inset 0 0 60px rgba(190,130,255,0.16)',
    nebulaOn: true,
    galaxyOn: true,
  };
}
