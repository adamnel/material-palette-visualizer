/**
 * Theme Applier Utility
 * Applies color system to CSS custom properties for Material Web components
 */

/**
 * List of all Material Design 2 semantic color roles
 */
export const SEMANTIC_ROLES = [
  'primary',
  'on-primary',
  'primary-container',
  'on-primary-container',
  'secondary',
  'on-secondary',
  'secondary-container',
  'on-secondary-container',
  'tertiary',
  'on-tertiary',
  'tertiary-container',
  'on-tertiary-container',
  'error',
  'on-error',
  'error-container',
  'on-error-container',
  'background',
  'on-background',
  'surface',
  'on-surface',
  'surface-variant',
  'on-surface-variant',
  'outline',
  'outline-variant',
  'inverse-surface',
  'inverse-on-surface',
  'inverse-primary',
  'scrim',
  'shadow'
];

/**
 * Semantic role categories for UI grouping
 */
export const SEMANTIC_CATEGORIES = {
  'primary': 'primary',
  'on-primary': 'primary',
  'primary-container': 'primary',
  'on-primary-container': 'primary',
  'secondary': 'secondary',
  'on-secondary': 'secondary',
  'secondary-container': 'secondary',
  'on-secondary-container': 'secondary',
  'tertiary': 'tertiary',
  'on-tertiary': 'tertiary',
  'tertiary-container': 'tertiary',
  'on-tertiary-container': 'tertiary',
  'error': 'error',
  'on-error': 'error',
  'error-container': 'error',
  'on-error-container': 'error',
  'background': 'surface',
  'on-background': 'surface',
  'surface': 'surface',
  'on-surface': 'surface',
  'surface-variant': 'surface',
  'on-surface-variant': 'surface',
  'outline': 'surface',
  'outline-variant': 'surface',
  'inverse-surface': 'surface',
  'inverse-on-surface': 'surface',
  'inverse-primary': 'primary',
  'scrim': 'surface',
  'shadow': 'surface'
};

/**
 * Pairs of semantic roles that should have sufficient contrast
 */
export const CONTRAST_PAIRS = [
  ['primary', 'on-primary'],
  ['primary-container', 'on-primary-container'],
  ['secondary', 'on-secondary'],
  ['secondary-container', 'on-secondary-container'],
  ['tertiary', 'on-tertiary'],
  ['tertiary-container', 'on-tertiary-container'],
  ['error', 'on-error'],
  ['error-container', 'on-error-container'],
  ['background', 'on-background'],
  ['surface', 'on-surface'],
  ['surface-variant', 'on-surface-variant'],
  ['inverse-surface', 'inverse-on-surface']
];

/**
 * Apply color system to document root CSS custom properties
 * @param {Object} colorSystem - The color system state object
 * @param {string} mode - 'light' or 'dark'
 */
export function applyTheme(colorSystem, mode) {
  const root = document.documentElement;
  const semanticMapping = colorSystem.semanticMapping[mode];

  // Apply each semantic color as a CSS custom property
  SEMANTIC_ROLES.forEach(role => {
    const mapping = semanticMapping[role];
    if (mapping) {
      const palette = colorSystem.palettes[mapping.palette];
      if (palette && palette.tones && palette.tones[mapping.tone] !== undefined) {
        const hexValue = palette.tones[mapping.tone];
        const cssVarName = `--md-sys-color-${role}`;
        root.style.setProperty(cssVarName, hexValue);
      }
    }
  });

  // Set theme mode attribute
  root.setAttribute('data-theme', mode);
}

/**
 * Resolve a semantic color to its actual hex value
 * @param {Object} colorSystem - The color system state object
 * @param {string} role - Semantic role name
 * @param {string} mode - 'light' or 'dark'
 * @returns {string|null} Hex color value or null if not found
 */
export function resolveSemanticColor(colorSystem, role, mode) {
  const mapping = colorSystem.semanticMapping[mode][role];
  if (!mapping) return null;

  const palette = colorSystem.palettes[mapping.palette];
  if (!palette || !palette.tones) return null;

  return palette.tones[mapping.tone] || null;
}

/**
 * Get all resolved semantic colors for a mode
 * @param {Object} colorSystem - The color system state object
 * @param {string} mode - 'light' or 'dark'
 * @returns {Object} Map of role name to hex value
 */
export function getAllResolvedColors(colorSystem, mode) {
  const resolved = {};

  SEMANTIC_ROLES.forEach(role => {
    const hex = resolveSemanticColor(colorSystem, role, mode);
    if (hex) {
      resolved[role] = hex;
    }
  });

  return resolved;
}

/**
 * Generate CSS custom properties string for export
 * @param {Object} colorSystem - The color system state object
 * @param {string} mode - 'light' or 'dark'
 * @returns {string} CSS string with custom properties
 */
export function generateCSSExport(colorSystem, mode) {
  const resolved = getAllResolvedColors(colorSystem, mode);
  const lines = [];

  SEMANTIC_ROLES.forEach(role => {
    if (resolved[role]) {
      const mapping = colorSystem.semanticMapping[mode][role];
      const comment = `/* from ${mapping.palette}-${mapping.tone} */`;
      lines.push(`  --md-sys-color-${role}: ${resolved[role]}; ${comment}`);
    }
  });

  return lines.join('\n');
}

/**
 * Generate complete CSS export with both light and dark themes
 * @param {Object} colorSystem - The color system state object
 * @returns {string} Complete CSS string
 */
export function generateCompleteCSSExport(colorSystem) {
  const lightCSS = generateCSSExport(colorSystem, 'light');
  const darkCSS = generateCSSExport(colorSystem, 'dark');

  return `:root[data-theme="light"] {
  /* Light Theme - Material Design 2 Color System */
${lightCSS}
}

:root[data-theme="dark"] {
  /* Dark Theme - Material Design 2 Color System */
${darkCSS}
}`;
}

/**
 * Create Material Web component theme tokens
 * @param {Object} colorSystem - The color system state object
 * @param {string} mode - 'light' or 'dark'
 * @returns {Object} Theme token object for Material Web
 */
export function createMaterialWebTokens(colorSystem, mode) {
  const resolved = getAllResolvedColors(colorSystem, mode);
  const tokens = {};

  SEMANTIC_ROLES.forEach(role => {
    if (resolved[role]) {
      // Convert to Material Web token format
      const tokenName = `md-sys-color-${role}`;
      tokens[tokenName] = resolved[role];
    }
  });

  return tokens;
}

/**
 * Check if the theme needs to be re-applied
 * @param {Object} previousState - Previous color system state
 * @param {Object} currentState - Current color system state
 * @param {string} mode - Current theme mode
 * @returns {boolean} Whether theme needs update
 */
export function themeNeedsUpdate(previousState, currentState, mode) {
  if (!previousState) return true;

  // Check if semantic mappings changed
  const prevMapping = JSON.stringify(previousState.semanticMapping[mode]);
  const currMapping = JSON.stringify(currentState.semanticMapping[mode]);
  if (prevMapping !== currMapping) return true;

  // Check if relevant palette tones changed
  const semanticMapping = currentState.semanticMapping[mode];
  for (const role of SEMANTIC_ROLES) {
    const mapping = semanticMapping[role];
    if (mapping) {
      const prevPalette = previousState.palettes[mapping.palette];
      const currPalette = currentState.palettes[mapping.palette];
      if (!prevPalette || !currPalette) return true;
      if (prevPalette.tones[mapping.tone] !== currPalette.tones[mapping.tone]) return true;
    }
  }

  return false;
}
