import { colorHarmony } from './colorHarmony';

// Test cases for color harmony algorithms
describe('Color Harmony Algorithms', () => {
  // Test complementary color scheme
  describe('Complementary', () => {
    it('should generate complementary colors', () => {
      const baseColor = '#FF0000'; // Red
      const result = colorHarmony.complementary(baseColor);
      
      expect(result).toHaveLength(2);
      expect(result[0]).toBe(baseColor);
      // Complementary of red should be cyan
      expect(result[1]).toBe('#00FFFF');
    });
    
    it('should handle different base colors', () => {
      const baseColor = '#00FF00'; // Green
      const result = colorHarmony.complementary(baseColor);
      
      expect(result).toHaveLength(2);
      expect(result[0]).toBe(baseColor);
      // Complementary of green should be magenta
      expect(result[1]).toBe('#FF00FF');
    });
  });
  
  // Test analogous color scheme
  describe('Analogous', () => {
    it('should generate analogous colors', () => {
      const baseColor = '#FF0000'; // Red
      const result = colorHarmony.analogous(baseColor);
      
      expect(result).toHaveLength(3);
      // Analogous colors for red should be orange-red, red, and red-violet
      expect(result[1]).toBe(baseColor);
    });
  });
  
  // Test triadic color scheme
  describe('Triadic', () => {
    it('should generate triadic colors', () => {
      const baseColor = '#FF0000'; // Red
      const result = colorHarmony.triadic(baseColor);
      
      expect(result).toHaveLength(3);
      expect(result[0]).toBe(baseColor);
      // Triadic colors for red should be red, green, and blue
      expect(result[1]).toBe('#00FF00');
      expect(result[2]).toBe('#0000FF');
    });
  });
});
