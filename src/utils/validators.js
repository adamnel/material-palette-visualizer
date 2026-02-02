/**
 * Validators Utility
 * Input validation and name formatting utilities
 */

/**
 * Validate kebab-case palette name
 * @param {string} name - Name to validate
 * @returns {Object} { valid: boolean, error: string | null }
 */
export function validatePaletteName(name) {
  if (!name || name.trim().length === 0) {
    return { valid: false, error: 'Name is required' };
  }

  const trimmed = name.trim();

  // Check length
  if (trimmed.length < 2) {
    return { valid: false, error: 'Name must be at least 2 characters' };
  }

  if (trimmed.length > 50) {
    return { valid: false, error: 'Name must be 50 characters or less' };
  }

  // Check kebab-case format
  const kebabRegex = /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/;
  if (!kebabRegex.test(trimmed)) {
    return {
      valid: false,
      error: 'Name must be kebab-case (lowercase letters, numbers, hyphens)'
    };
  }

  return { valid: true, error: null };
}

/**
 * Convert string to kebab-case
 * @param {string} str - String to convert
 * @returns {string} Kebab-case string
 */
export function toKebabCase(str) {
  return str
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-+/g, '-');
}

/**
 * Validate hex color
 * @param {string} hex - Hex color to validate
 * @returns {Object} { valid: boolean, error: string | null }
 */
export function validateHexColor(hex) {
  if (!hex || hex.trim().length === 0) {
    return { valid: false, error: 'Color is required' };
  }

  const trimmed = hex.trim();

  // Check hex format (with or without #)
  const hexRegex = /^#?([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
  if (!hexRegex.test(trimmed)) {
    return { valid: false, error: 'Invalid hex color format' };
  }

  return { valid: true, error: null };
}

/**
 * Validate tone number
 * @param {number|string} tone - Tone value to validate
 * @returns {Object} { valid: boolean, error: string | null, value: number }
 */
export function validateTone(tone) {
  const num = parseInt(tone, 10);

  if (isNaN(num)) {
    return { valid: false, error: 'Tone must be a number', value: 50 };
  }

  if (num < 0 || num > 100) {
    return { valid: false, error: 'Tone must be between 0 and 100', value: Math.max(0, Math.min(100, num)) };
  }

  return { valid: true, error: null, value: num };
}

/**
 * Check if palette name is unique
 * @param {string} name - Name to check
 * @param {Object} palettes - Existing palettes object
 * @param {string} excludeName - Name to exclude from check (for editing)
 * @returns {Object} { valid: boolean, error: string | null }
 */
export function isUniquePaletteName(name, palettes, excludeName = null) {
  const normalized = name.trim().toLowerCase();

  for (const existingName of Object.keys(palettes)) {
    if (existingName.toLowerCase() === normalized && existingName !== excludeName) {
      return { valid: false, error: 'A palette with this name already exists' };
    }
  }

  return { valid: true, error: null };
}

/**
 * Validate complete palette data
 * @param {string} name - Palette name
 * @param {string} baseColor - Base color hex
 * @param {Object} existingPalettes - Existing palettes for uniqueness check
 * @param {string} excludeName - Name to exclude (for editing)
 * @returns {Object} { valid: boolean, errors: string[] }
 */
export function validatePaletteData(name, baseColor, existingPalettes, excludeName = null) {
  const errors = [];

  const nameValidation = validatePaletteName(name);
  if (!nameValidation.valid) {
    errors.push(nameValidation.error);
  }

  const colorValidation = validateHexColor(baseColor);
  if (!colorValidation.valid) {
    errors.push(colorValidation.error);
  }

  if (nameValidation.valid && existingPalettes) {
    const uniqueValidation = isUniquePaletteName(name, existingPalettes, excludeName);
    if (!uniqueValidation.valid) {
      errors.push(uniqueValidation.error);
    }
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Format semantic role name for display
 * @param {string} role - Semantic role name (kebab-case)
 * @returns {string} Formatted display name
 */
export function formatRoleName(role) {
  return role
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/**
 * Parse semantic role to category
 * @param {string} role - Semantic role name
 * @returns {string} Category name
 */
export function getRoleCategory(role) {
  if (role.includes('primary')) return 'primary';
  if (role.includes('secondary')) return 'secondary';
  if (role.includes('tertiary')) return 'tertiary';
  if (role.includes('error')) return 'error';
  return 'surface';
}

/**
 * Check if a palette is in use by semantic mappings
 * @param {string} paletteName - Name of palette to check
 * @param {Object} semanticMapping - Semantic mapping object (both modes)
 * @returns {Object} { inUse: boolean, usages: Array<{mode: string, role: string}> }
 */
export function isPaletteInUse(paletteName, semanticMapping) {
  const usages = [];

  for (const mode of ['light', 'dark']) {
    for (const [role, mapping] of Object.entries(semanticMapping[mode])) {
      if (mapping.palette === paletteName) {
        usages.push({ mode, role });
      }
    }
  }

  return {
    inUse: usages.length > 0,
    usages
  };
}
