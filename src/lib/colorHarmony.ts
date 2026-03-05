// Color harmony algorithms for generating complementary, analogous, and triadic color schemes

// Convert hex to HSL
const hexToHsl = (hex: string): { h: number; s: number; l: number } => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return { h: 0, s: 0, l: 0 };
  
  const r = parseInt(result[1], 16) / 255;
  const g = parseInt(result[2], 16) / 255;
  const b = parseInt(result[3], 16) / 255;
  
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }
  
  return { h: h * 360, s: s * 100, l: l * 100 };
};

// Convert HSL to hex
const hslToHex = (h: number, s: number, l: number): string => {
  s /= 100;
  l /= 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => {
    const color = l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return Math.round(255 * color).toString(16).padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`;
};

// Generate complementary color scheme
// Complementary colors are opposite each other on the color wheel
const complementary = (baseColor: string): string[] => {
  const { h, s, l } = hexToHsl(baseColor);
  const complementaryHue = (h + 180) % 360;
  return [baseColor, hslToHex(complementaryHue, s, l)];
};

// Generate analogous color scheme
// Analogous colors are adjacent to each other on the color wheel
const analogous = (baseColor: string): string[] => {
  const { h, s, l } = hexToHsl(baseColor);
  const analogous1 = (h - 30 + 360) % 360;
  const analogous2 = (h + 30) % 360;
  return [hslToHex(analogous1, s, l), baseColor, hslToHex(analogous2, s, l)];
};

// Generate triadic color scheme
// Triadic colors are evenly spaced around the color wheel
const triadic = (baseColor: string): string[] => {
  const { h, s, l } = hexToHsl(baseColor);
  const triadic1 = (h + 120) % 360;
  const triadic2 = (h + 240) % 360;
  return [baseColor, hslToHex(triadic1, s, l), hslToHex(triadic2, s, l)];
};

// Export all color harmony functions
export const colorHarmony = {
  complementary,
  analogous,
  triadic
};
