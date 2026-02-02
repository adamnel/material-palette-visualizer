/**
 * HSLuv Palette Generation Utility
 * Generates full 0-100 tone palettes using HSLuv color space
 */

import { Hsluv } from 'hsluv';

/**
 * Convert hex color to HSLuv values
 * @param {string} hex - Hex color string
 * @returns {number[]} [h, s, l] values
 */
function hexToHsluv(hex) {
  const conv = new Hsluv();
  conv.hex = hex;
  conv.hexToHsluv();
  return [conv.hsluv_h, conv.hsluv_s, conv.hsluv_l];
}

/**
 * Convert HSLuv values to hex color
 * @param {number[]} hsl - [h, s, l] values
 * @returns {string} Hex color string
 */
function hsluvToHex(hsl) {
  const conv = new Hsluv();
  conv.hsluv_h = hsl[0];
  conv.hsluv_s = hsl[1];
  conv.hsluv_l = hsl[2];
  conv.hsluvToHex();
  return conv.hex;
}

/**
 * Generate a full 101-tone palette (0-100) from a base color
 * @param {string} baseColorHex - Base color in hex format (e.g., "#6750A4")
 * @param {string} paletteName - Name of the palette (kebab-case)
 * @returns {Object} Palette object with tones 0-100
 */
export function generateFullPalette(baseColorHex, paletteName) {
  // Normalize hex color
  const normalizedHex = normalizeHex(baseColorHex);

  // Convert base color to HSLuv
  const [h, s, l] = hexToHsluv(normalizedHex);

  const palette = {
    name: paletteName,
    base: normalizedHex,
    tones: {}
  };

  // Generate all 101 tones (0-100)
  for (let tone = 0; tone <= 100; tone++) {
    const targetLightness = tone;

    // Adjust saturation for extreme tones to maintain color appearance
    let adjustedSaturation = s;
    if (tone < 10) {
      // Reduce saturation for very dark tones
      adjustedSaturation = s * (tone / 10) * 0.5;
    } else if (tone > 90) {
      // Reduce saturation for very light tones
      adjustedSaturation = s * ((100 - tone) / 10) * 0.5;
    }

    // Generate hex color for this tone
    const hex = hsluvToHex([h, adjustedSaturation, targetLightness]).toLowerCase();

    palette.tones[tone] = hex;
  }

  return palette;
}

/**
 * Normalize a hex color to lowercase with # prefix
 * @param {string} hex - Hex color string
 * @returns {string} Normalized hex color
 */
export function normalizeHex(hex) {
  let normalized = hex.trim();
  if (!normalized.startsWith('#')) {
    normalized = '#' + normalized;
  }
  // Expand shorthand (e.g., #abc -> #aabbcc)
  if (normalized.length === 4) {
    normalized = '#' + normalized[1] + normalized[1] + normalized[2] + normalized[2] + normalized[3] + normalized[3];
  }
  return normalized.toLowerCase();
}

/**
 * Create a CSS gradient string from a palette's tones
 * @param {Object} tones - Tone values object (0-100)
 * @returns {string} CSS linear-gradient string
 */
export function createGradientFromPalette(tones) {
  const stops = [];
  // Sample every 10th tone for gradient performance
  for (let tone = 0; tone <= 100; tone += 5) {
    const color = tones[tone];
    const position = tone;
    stops.push(`${color} ${position}%`);
  }
  return `linear-gradient(to right, ${stops.join(', ')})`;
}

/**
 * Get contrasting text color (black or white) for a given background
 * @param {string} hex - Background color in hex format
 * @returns {string} "#000000" or "#ffffff"
 */
export function getContrastingTextColor(hex) {
  const rgb = hexToRgb(hex);
  // Calculate relative luminance
  const luminance = (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;
  return luminance > 0.5 ? '#000000' : '#ffffff';
}

/**
 * Convert hex to RGB object
 * @param {string} hex - Hex color string
 * @returns {Object} {r, g, b} values
 */
export function hexToRgb(hex) {
  const normalized = normalizeHex(hex);
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(normalized);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : { r: 0, g: 0, b: 0 };
}

/**
 * Calculate contrast ratio between two colors
 * @param {string} hex1 - First color in hex format
 * @param {string} hex2 - Second color in hex format
 * @returns {number} Contrast ratio (1-21)
 */
export function calculateContrastRatio(hex1, hex2) {
  const lum1 = getRelativeLuminance(hex1);
  const lum2 = getRelativeLuminance(hex2);
  const lighter = Math.max(lum1, lum2);
  const darker = Math.min(lum1, lum2);
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Get relative luminance of a color
 * @param {string} hex - Hex color string
 * @returns {number} Relative luminance (0-1)
 */
function getRelativeLuminance(hex) {
  const rgb = hexToRgb(hex);
  const [r, g, b] = [rgb.r, rgb.g, rgb.b].map(v => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Check if contrast ratio meets WCAG AA requirements
 * @param {number} ratio - Contrast ratio
 * @param {string} type - "normal" or "large" text
 * @returns {boolean} Whether the ratio passes WCAG AA
 */
export function meetsWCAGAA(ratio, type = 'normal') {
  return type === 'large' ? ratio >= 3 : ratio >= 4.5;
}

/**
 * Check if contrast ratio meets WCAG AAA requirements
 * @param {number} ratio - Contrast ratio
 * @param {string} type - "normal" or "large" text
 * @returns {boolean} Whether the ratio passes WCAG AAA
 */
export function meetsWCAGAAA(ratio, type = 'normal') {
  return type === 'large' ? ratio >= 4.5 : ratio >= 7;
}

/**
 * Find the closest tone in a palette to a target color
 * @param {Object} tones - Palette tones object
 * @param {string} targetHex - Target color to match
 * @returns {number} Closest tone number
 */
export function findClosestTone(tones, targetHex) {
  const targetRgb = hexToRgb(targetHex);
  let closestTone = 50;
  let smallestDistance = Infinity;

  for (let tone = 0; tone <= 100; tone++) {
    const toneRgb = hexToRgb(tones[tone]);
    const distance = Math.sqrt(
      Math.pow(targetRgb.r - toneRgb.r, 2) +
      Math.pow(targetRgb.g - toneRgb.g, 2) +
      Math.pow(targetRgb.b - toneRgb.b, 2)
    );
    if (distance < smallestDistance) {
      smallestDistance = distance;
      closestTone = tone;
    }
  }

  return closestTone;
}
