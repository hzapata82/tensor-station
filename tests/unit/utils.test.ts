import { describe, it, expect } from 'vitest';
import { slugify, formatCurrency } from '@/lib/utils';

describe('Utility Functions', () => {
  describe('slugify', () => {
    it('should convert text to lowercase and replace spaces with hyphens', () => {
      expect(slugify('Hello World')).toBe('hello-world');
    });

    it('should remove special characters and accents', () => {
      expect(slugify('Canción del Verano!')).toBe('cancion-del-verano');
    });

    it('should handle leading/trailing hyphens', () => {
      expect(slugify('---Hello World---')).toBe('hello-world');
    });
  });

  describe('formatCurrency', () => {
    it('should format numbers as MXN currency by default', () => {
      const formatted = formatCurrency(100);
      // We check for the numeric part and currency symbol
      // Note: Intl formatting can vary slightly between environments, so we look for core components
      expect(formatted).toContain('100');
      expect(formatted).toContain('$');
    });
  });
});
