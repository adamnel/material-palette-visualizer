/**
 * Semantic Mapper Component
 * Handles mapping of semantic color roles to palette tones
 */

import { SEMANTIC_ROLES, SEMANTIC_CATEGORIES, CONTRAST_PAIRS, resolveSemanticColor } from '../utils/theme-applier.js';
import { calculateContrastRatio, meetsWCAGAA } from '../utils/hsluv-generator.js';
import { formatRoleName } from '../utils/validators.js';

/**
 * Default semantic mappings for light and dark themes
 */
export const DEFAULT_MAPPINGS = {
  light: {
    'primary': { palette: 'digital-blue', tone: 40 },
    'on-primary': { palette: 'digital-blue', tone: 100 },
    'primary-container': { palette: 'digital-blue', tone: 90 },
    'on-primary-container': { palette: 'digital-blue', tone: 10 },
    'secondary': { palette: 'brand-purple', tone: 40 },
    'on-secondary': { palette: 'brand-purple', tone: 100 },
    'secondary-container': { palette: 'brand-purple', tone: 90 },
    'on-secondary-container': { palette: 'brand-purple', tone: 10 },
    'tertiary': { palette: 'warm-coral', tone: 40 },
    'on-tertiary': { palette: 'warm-coral', tone: 100 },
    'tertiary-container': { palette: 'warm-coral', tone: 90 },
    'on-tertiary-container': { palette: 'warm-coral', tone: 10 },
    'error': { palette: 'alert-red', tone: 40 },
    'on-error': { palette: 'alert-red', tone: 100 },
    'error-container': { palette: 'alert-red', tone: 90 },
    'on-error-container': { palette: 'alert-red', tone: 10 },
    'background': { palette: 'neutral-gray', tone: 99 },
    'on-background': { palette: 'neutral-gray', tone: 10 },
    'surface': { palette: 'neutral-gray', tone: 99 },
    'on-surface': { palette: 'neutral-gray', tone: 10 },
    'surface-variant': { palette: 'neutral-gray', tone: 90 },
    'on-surface-variant': { palette: 'neutral-gray', tone: 30 },
    'outline': { palette: 'neutral-gray', tone: 50 },
    'outline-variant': { palette: 'neutral-gray', tone: 80 },
    'inverse-surface': { palette: 'neutral-gray', tone: 20 },
    'inverse-on-surface': { palette: 'neutral-gray', tone: 95 },
    'inverse-primary': { palette: 'digital-blue', tone: 80 },
    'scrim': { palette: 'neutral-gray', tone: 0 },
    'shadow': { palette: 'neutral-gray', tone: 0 }
  },
  dark: {
    'primary': { palette: 'digital-blue', tone: 80 },
    'on-primary': { palette: 'digital-blue', tone: 20 },
    'primary-container': { palette: 'digital-blue', tone: 30 },
    'on-primary-container': { palette: 'digital-blue', tone: 90 },
    'secondary': { palette: 'brand-purple', tone: 80 },
    'on-secondary': { palette: 'brand-purple', tone: 20 },
    'secondary-container': { palette: 'brand-purple', tone: 30 },
    'on-secondary-container': { palette: 'brand-purple', tone: 90 },
    'tertiary': { palette: 'warm-coral', tone: 80 },
    'on-tertiary': { palette: 'warm-coral', tone: 20 },
    'tertiary-container': { palette: 'warm-coral', tone: 30 },
    'on-tertiary-container': { palette: 'warm-coral', tone: 90 },
    'error': { palette: 'alert-red', tone: 80 },
    'on-error': { palette: 'alert-red', tone: 20 },
    'error-container': { palette: 'alert-red', tone: 30 },
    'on-error-container': { palette: 'alert-red', tone: 90 },
    'background': { palette: 'neutral-gray', tone: 10 },
    'on-background': { palette: 'neutral-gray', tone: 90 },
    'surface': { palette: 'neutral-gray', tone: 10 },
    'on-surface': { palette: 'neutral-gray', tone: 90 },
    'surface-variant': { palette: 'neutral-gray', tone: 30 },
    'on-surface-variant': { palette: 'neutral-gray', tone: 80 },
    'outline': { palette: 'neutral-gray', tone: 60 },
    'outline-variant': { palette: 'neutral-gray', tone: 30 },
    'inverse-surface': { palette: 'neutral-gray', tone: 90 },
    'inverse-on-surface': { palette: 'neutral-gray', tone: 20 },
    'inverse-primary': { palette: 'digital-blue', tone: 40 },
    'scrim': { palette: 'neutral-gray', tone: 0 },
    'shadow': { palette: 'neutral-gray', tone: 0 }
  }
};

/**
 * Initialize the semantic mapper
 * @param {HTMLElement} container - Container element
 * @param {Object} state - Application state
 * @param {Function} onStateChange - State change callback
 */
export function initSemanticMapper(container, state, onStateChange) {
  // Setup mapping mode toggle
  setupMappingModeToggle(state, onStateChange, container);

  // Render initial mappings
  renderSemanticMappings(container, state, state.currentMode, onStateChange);
}

/**
 * Setup the light/dark mode toggle for mappings
 * @param {Object} state - Application state
 * @param {Function} onStateChange - State change callback
 * @param {HTMLElement} container - Container element
 */
function setupMappingModeToggle(state, onStateChange, container) {
  const toggle = document.getElementById('mappingModeToggle');
  if (!toggle) return;

  const buttons = toggle.querySelectorAll('md-outlined-segmented-button');
  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const mode = button.dataset.mode;
      buttons.forEach(b => b.selected = b === button);

      // Update state and re-render
      state.mappingEditMode = mode;
      renderSemanticMappings(container, state, mode, onStateChange);
    });
  });
}

/**
 * Render semantic color mappings
 * @param {HTMLElement} container - Container element
 * @param {Object} state - Application state
 * @param {string} mode - 'light' or 'dark'
 * @param {Function} onStateChange - State change callback
 */
export function renderSemanticMappings(container, state, mode, onStateChange) {
  const paletteNames = Object.keys(state.palettes);

  if (paletteNames.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <md-icon>link_off</md-icon>
        <p>No palettes available for mapping.</p>
        <p>Create palettes first to map semantic colors.</p>
      </div>
    `;
    return;
  }

  // Group roles by category
  const groupedRoles = groupRolesByCategory();

  let html = '';

  for (const [category, roles] of Object.entries(groupedRoles)) {
    html += `<div class="semantic-category" data-category="${category}">`;
    html += `<h4 style="font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.1em; color: var(--md-sys-color-on-surface-variant); margin: 12px 0 8px; padding: 0 12px;">${formatCategoryName(category)}</h4>`;

    for (const role of roles) {
      const mapping = state.semanticMapping[mode][role];
      const resolvedColor = resolveSemanticColor(state, role, mode);
      const contrastInfo = getContrastInfo(role, state, mode);

      html += createMappingRowHTML(role, mapping, paletteNames, resolvedColor, contrastInfo, category);
    }

    html += '</div>';
  }

  container.innerHTML = html;

  // Setup event handlers
  setupMappingEventHandlers(container, state, mode, onStateChange);
}

/**
 * Group semantic roles by category
 * @returns {Object} Grouped roles
 */
function groupRolesByCategory() {
  const groups = {
    primary: [],
    secondary: [],
    tertiary: [],
    error: [],
    surface: []
  };

  SEMANTIC_ROLES.forEach(role => {
    const category = SEMANTIC_CATEGORIES[role] || 'surface';
    if (groups[category]) {
      groups[category].push(role);
    }
  });

  return groups;
}

/**
 * Format category name for display
 * @param {string} category - Category name
 * @returns {string} Formatted name
 */
function formatCategoryName(category) {
  return category.charAt(0).toUpperCase() + category.slice(1) + ' Colors';
}

/**
 * Create HTML for a mapping row
 * @param {string} role - Semantic role name
 * @param {Object} mapping - Current mapping
 * @param {string[]} paletteNames - Available palette names
 * @param {string|null} resolvedColor - Resolved hex color
 * @param {Object} contrastInfo - Contrast accessibility info
 * @param {string} category - Category name
 * @returns {string} HTML string
 */
function createMappingRowHTML(role, mapping, paletteNames, resolvedColor, contrastInfo, category) {
  const paletteOptions = paletteNames.map(name =>
    `<option value="${name}" ${mapping?.palette === name ? 'selected' : ''}>${name}</option>`
  ).join('');

  const previewStyle = resolvedColor
    ? `background-color: ${resolvedColor};`
    : 'background-color: #ccc;';

  const contrastIndicator = contrastInfo
    ? `<div class="contrast-indicator ${contrastInfo.passes ? 'pass' : 'fail'}" title="Contrast ratio: ${contrastInfo.ratio.toFixed(2)}:1">${contrastInfo.passes ? '✓' : '!'}</div>`
    : '';

  return `
    <div class="semantic-mapping-row" data-role="${role}" data-category="${category}">
      <span class="semantic-role-name">${role}</span>
      <div class="semantic-mapping-controls">
        <select class="palette-select" data-role="${role}">
          ${paletteOptions}
        </select>
        <input type="number"
               class="tone-input"
               value="${mapping?.tone ?? 50}"
               min="0"
               max="100"
               data-role="${role}">
      </div>
      <div class="semantic-preview-swatch" style="${previewStyle}" title="${resolvedColor || 'No color'}"></div>
      ${contrastIndicator}
      <button class="reset-btn" data-role="${role}" title="Reset to default">
        <md-icon>restart_alt</md-icon>
      </button>
    </div>
  `;
}

/**
 * Get contrast info for an "on-*" role with its background
 * @param {string} role - Semantic role name
 * @param {Object} state - Application state
 * @param {string} mode - Theme mode
 * @returns {Object|null} Contrast info or null
 */
function getContrastInfo(role, state, mode) {
  // Find the matching contrast pair
  for (const [bg, fg] of CONTRAST_PAIRS) {
    if (fg === role) {
      const bgColor = resolveSemanticColor(state, bg, mode);
      const fgColor = resolveSemanticColor(state, role, mode);

      if (bgColor && fgColor) {
        const ratio = calculateContrastRatio(bgColor, fgColor);
        return {
          ratio,
          passes: meetsWCAGAA(ratio),
          background: bg
        };
      }
    }
  }

  return null;
}

/**
 * Setup event handlers for mapping rows
 * @param {HTMLElement} container - Container element
 * @param {Object} state - Application state
 * @param {string} mode - Theme mode
 * @param {Function} onStateChange - State change callback
 */
function setupMappingEventHandlers(container, state, mode, onStateChange) {
  // Palette selects
  const selects = container.querySelectorAll('.palette-select');
  selects.forEach(select => {
    select.addEventListener('change', (e) => {
      const role = e.target.dataset.role;
      state.semanticMapping[mode][role].palette = e.target.value;
      onStateChange('semanticMappingChanged', { role, mode, field: 'palette' });
    });
  });

  // Tone inputs
  const toneInputs = container.querySelectorAll('.tone-input');
  toneInputs.forEach(input => {
    input.addEventListener('change', (e) => {
      const role = e.target.dataset.role;
      let value = parseInt(e.target.value, 10);

      // Clamp value
      if (isNaN(value)) value = 50;
      value = Math.max(0, Math.min(100, value));
      e.target.value = value;

      state.semanticMapping[mode][role].tone = value;
      onStateChange('semanticMappingChanged', { role, mode, field: 'tone' });
    });
  });

  // Reset buttons
  const resetBtns = container.querySelectorAll('.reset-btn');
  resetBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const role = btn.dataset.role;
      const defaultMapping = DEFAULT_MAPPINGS[mode][role];

      if (defaultMapping) {
        state.semanticMapping[mode][role] = { ...defaultMapping };
        onStateChange('semanticMappingReset', { role, mode });
      }
    });
  });
}

/**
 * Update preview swatches and contrast indicators
 * @param {HTMLElement} container - Container element
 * @param {Object} state - Application state
 * @param {string} mode - Theme mode
 */
export function updateSemanticPreviews(container, state, mode) {
  const rows = container.querySelectorAll('.semantic-mapping-row');

  rows.forEach(row => {
    const role = row.dataset.role;
    const resolvedColor = resolveSemanticColor(state, role, mode);
    const swatch = row.querySelector('.semantic-preview-swatch');

    if (swatch && resolvedColor) {
      swatch.style.backgroundColor = resolvedColor;
      swatch.title = resolvedColor;
    }

    // Update contrast indicator
    const contrastInfo = getContrastInfo(role, state, mode);
    const existingIndicator = row.querySelector('.contrast-indicator');

    if (contrastInfo) {
      if (existingIndicator) {
        existingIndicator.className = `contrast-indicator ${contrastInfo.passes ? 'pass' : 'fail'}`;
        existingIndicator.title = `Contrast ratio: ${contrastInfo.ratio.toFixed(2)}:1`;
        existingIndicator.textContent = contrastInfo.passes ? '✓' : '!';
      }
    }
  });
}

/**
 * Reset all mappings to defaults
 * @param {Object} state - Application state
 * @param {string} mode - Theme mode
 * @param {Function} onStateChange - State change callback
 */
export function resetAllMappings(state, mode, onStateChange) {
  state.semanticMapping[mode] = JSON.parse(JSON.stringify(DEFAULT_MAPPINGS[mode]));
  onStateChange('allMappingsReset', { mode });
}

/**
 * Get semantic mappings for export
 * @param {Object} state - Application state
 * @param {string} mode - Theme mode
 * @returns {Object} Export-ready mappings
 */
export function getSemanticMappingsForExport(state, mode) {
  const mappings = {};

  SEMANTIC_ROLES.forEach(role => {
    const mapping = state.semanticMapping[mode][role];
    if (mapping) {
      mappings[role] = {
        value: `{theme.${mode}.palettes.${mapping.palette}-${mapping.tone}}`,
        type: 'color'
      };
    }
  });

  return mappings;
}
