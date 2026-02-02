/**
 * Export Manager Component
 * Handles JSON and CSS export functionality
 */

import { copyJSON, copyCSS, showToast } from '../utils/clipboard.js';
import { generateCompleteCSSExport, SEMANTIC_ROLES } from '../utils/theme-applier.js';

/**
 * Initialize export manager
 * @param {Object} state - Application state
 */
export function initExportManager(state) {
  setupExportButtons(state);
  setupPresetButtons(state);
}

/**
 * Setup export button event handlers
 * @param {Object} state - Application state
 */
function setupExportButtons(state) {
  // Export Palettes (Light) JSON
  const exportPalettesLightBtn = document.getElementById('exportPalettesLight');
  if (exportPalettesLightBtn) {
    exportPalettesLightBtn.addEventListener('click', () => {
      const data = exportPalettesJSON(state, 'light');
      copyJSON(data, 'Palettes (Light) JSON');
    });
  }

  // Export Palettes (Dark) JSON
  const exportPalettesDarkBtn = document.getElementById('exportPalettesDark');
  if (exportPalettesDarkBtn) {
    exportPalettesDarkBtn.addEventListener('click', () => {
      const data = exportPalettesJSON(state, 'dark');
      copyJSON(data, 'Palettes (Dark) JSON');
    });
  }

  // Export Semantic Colors (Light) JSON
  const exportSemanticLightBtn = document.getElementById('exportSemanticLight');
  if (exportSemanticLightBtn) {
    exportSemanticLightBtn.addEventListener('click', () => {
      const data = exportSemanticColorsJSON(state, 'light');
      copyJSON(data, 'Semantic Colors (Light) JSON');
    });
  }

  // Export Semantic Colors (Dark) JSON
  const exportSemanticDarkBtn = document.getElementById('exportSemanticDark');
  if (exportSemanticDarkBtn) {
    exportSemanticDarkBtn.addEventListener('click', () => {
      const data = exportSemanticColorsJSON(state, 'dark');
      copyJSON(data, 'Semantic Colors (Dark) JSON');
    });
  }

  // Export Complete Theme JSON
  const exportCompleteBtn = document.getElementById('exportCompleteTheme');
  if (exportCompleteBtn) {
    exportCompleteBtn.addEventListener('click', () => {
      const data = exportCompleteThemeJSON(state);
      copyJSON(data, 'Complete Theme JSON');
    });
  }

  // Export CSS Custom Properties
  const exportCSSBtn = document.getElementById('exportCSS');
  if (exportCSSBtn) {
    exportCSSBtn.addEventListener('click', () => {
      const css = generateCompleteCSSExport(state);
      copyCSS(css);
    });
  }
}

/**
 * Export palettes JSON for a specific mode
 * @param {Object} state - Application state
 * @param {string} mode - 'light' or 'dark'
 * @returns {Object} Export data
 */
export function exportPalettesJSON(state, mode) {
  const output = {
    theme: {
      [mode]: {
        palettes: {}
      }
    }
  };

  // Export ALL user-created palettes
  Object.values(state.palettes).forEach(palette => {
    if (!palette.tones || Object.keys(palette.tones).length === 0) {
      return; // Skip palettes that haven't been generated
    }

    for (let tone = 0; tone <= 100; tone++) {
      const tokenName = `${palette.name}-${tone}`;
      output.theme[mode].palettes[tokenName] = {
        value: palette.tones[tone],
        type: 'color'
      };
    }
  });

  return output;
}

/**
 * Export semantic colors JSON for a specific mode
 * @param {Object} state - Application state
 * @param {string} mode - 'light' or 'dark'
 * @returns {Object} Export data
 */
export function exportSemanticColorsJSON(state, mode) {
  const output = {
    theme: {
      [mode]: {
        colors: {}
      }
    }
  };

  // Export semantic mappings as token references
  SEMANTIC_ROLES.forEach(role => {
    const mapping = state.semanticMapping[mode][role];
    if (mapping) {
      const tokenRef = `{theme.${mode}.palettes.${mapping.palette}-${mapping.tone}}`;
      output.theme[mode].colors[role] = {
        value: tokenRef,
        type: 'color'
      };
    }
  });

  return output;
}

/**
 * Export complete theme JSON (palettes + semantic colors for both modes)
 * @param {Object} state - Application state
 * @returns {Object} Export data
 */
export function exportCompleteThemeJSON(state) {
  const lightPalettes = exportPalettesJSON(state, 'light');
  const darkPalettes = exportPalettesJSON(state, 'dark');
  const lightSemantic = exportSemanticColorsJSON(state, 'light');
  const darkSemantic = exportSemanticColorsJSON(state, 'dark');

  return {
    theme: {
      light: {
        palettes: lightPalettes.theme.light.palettes,
        colors: lightSemantic.theme.light.colors
      },
      dark: {
        palettes: darkPalettes.theme.dark.palettes,
        colors: darkSemantic.theme.dark.colors
      }
    }
  };
}

/**
 * Setup preset theme buttons
 * @param {Object} state - Application state
 */
function setupPresetButtons(state) {
  const presetButtons = document.querySelectorAll('[data-preset]');

  presetButtons.forEach(button => {
    button.addEventListener('click', () => {
      const presetName = button.dataset.preset;
      applyPreset(presetName, state);
    });
  });
}

/**
 * Apply a preset theme
 * @param {string} presetName - Name of the preset
 * @param {Object} state - Application state
 */
function applyPreset(presetName, state) {
  const presets = {
    'material-baseline': {
      palettes: {
        'digital-blue': '#6750A4',
        'brand-purple': '#625B71',
        'warm-coral': '#7D5260',
        'neutral-gray': '#67616f',
        'alert-red': '#B3261E'
      }
    },
    'ocean-blue': {
      palettes: {
        'digital-blue': '#0077B6',
        'brand-purple': '#48CAE4',
        'warm-coral': '#90E0EF',
        'neutral-gray': '#5C677D',
        'alert-red': '#E63946'
      }
    },
    'forest-green': {
      palettes: {
        'digital-blue': '#2D6A4F',
        'brand-purple': '#40916C',
        'warm-coral': '#74C69D',
        'neutral-gray': '#52796F',
        'alert-red': '#BC4749'
      }
    },
    'sunset-orange': {
      palettes: {
        'digital-blue': '#F77F00',
        'brand-purple': '#FCBF49',
        'warm-coral': '#EAE2B7',
        'neutral-gray': '#544E4B',
        'alert-red': '#D62828'
      }
    }
  };

  const preset = presets[presetName];
  if (!preset) {
    showToast('Unknown preset', 'error');
    return;
  }

  // Dispatch event to apply preset (will be handled in main.js)
  const event = new CustomEvent('applyPreset', {
    detail: { presetName, preset }
  });
  document.dispatchEvent(event);

  showToast(`Applied "${presetName}" preset`, 'success');
}

/**
 * Generate resolved colors export (hex values instead of references)
 * @param {Object} state - Application state
 * @param {string} mode - 'light' or 'dark'
 * @returns {Object} Export data with resolved hex values
 */
export function exportResolvedColorsJSON(state, mode) {
  const output = {
    theme: {
      [mode]: {
        colors: {}
      }
    }
  };

  SEMANTIC_ROLES.forEach(role => {
    const mapping = state.semanticMapping[mode][role];
    if (mapping) {
      const palette = state.palettes[mapping.palette];
      if (palette && palette.tones) {
        output.theme[mode].colors[role] = {
          value: palette.tones[mapping.tone],
          type: 'color',
          _source: `${mapping.palette}-${mapping.tone}`
        };
      }
    }
  });

  return output;
}

/**
 * Get export statistics
 * @param {Object} state - Application state
 * @returns {Object} Statistics about the export
 */
export function getExportStats(state) {
  const paletteCount = Object.keys(state.palettes).length;
  const generatedPaletteCount = Object.values(state.palettes)
    .filter(p => p.tones && Object.keys(p.tones).length > 0).length;

  const totalTones = generatedPaletteCount * 101; // 0-100 = 101 tones per palette

  const semanticRoleCount = SEMANTIC_ROLES.length;

  return {
    paletteCount,
    generatedPaletteCount,
    totalTones,
    semanticRoleCount,
    totalTokens: totalTones + (semanticRoleCount * 2) // light + dark semantic colors
  };
}
