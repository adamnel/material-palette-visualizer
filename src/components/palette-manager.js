/**
 * Palette Manager Component
 * Handles creation, editing, and deletion of color palettes
 */

import { generateFullPalette, createGradientFromPalette, getContrastingTextColor } from '../utils/hsluv-generator.js';
import { copyHexColor, copyJSON, showToast } from '../utils/clipboard.js';
import { validatePaletteData, isPaletteInUse, toKebabCase } from '../utils/validators.js';

/**
 * Initialize the palette manager
 * @param {HTMLElement} container - Container element for palette list
 * @param {Object} state - Application state reference
 * @param {Function} onStateChange - Callback when state changes
 */
export function initPaletteManager(container, state, onStateChange) {
  // Render initial palettes
  renderPaletteList(container, state, onStateChange);

  // Setup add palette dialog
  setupAddPaletteDialog(state, onStateChange, container);

  // Setup delete confirmation dialog
  setupDeleteConfirmDialog(state, onStateChange, container);
}

/**
 * Render the list of palettes
 * @param {HTMLElement} container - Container element
 * @param {Object} state - Application state
 * @param {Function} onStateChange - State change callback
 */
export function renderPaletteList(container, state, onStateChange) {
  const paletteNames = Object.keys(state.palettes);

  if (paletteNames.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <md-icon>palette</md-icon>
        <p>No palettes created yet.</p>
        <p>Click "Add New Palette" to get started.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = paletteNames.map(name => {
    const palette = state.palettes[name];
    return createPaletteCardHTML(palette, state);
  }).join('');

  // Setup event handlers for each palette card
  paletteNames.forEach(name => {
    setupPaletteCardEvents(container, name, state, onStateChange);
  });
}

/**
 * Create HTML for a palette card
 * @param {Object} palette - Palette object
 * @param {Object} state - Application state
 * @returns {string} HTML string
 */
function createPaletteCardHTML(palette, state) {
  const hasTones = palette.tones && Object.keys(palette.tones).length > 0;
  const gradientStyle = hasTones
    ? `background: ${createGradientFromPalette(palette.tones)};`
    : 'background: linear-gradient(to right, #ccc, #666);';

  // Check which tones are in use
  const tonesInUse = getTonesInUse(palette.name, state);

  return `
    <div class="palette-card" data-palette="${palette.name}">
      <div class="palette-card-header">
        <div class="palette-card-title">
          <div class="palette-base-color" style="background-color: ${palette.base};"></div>
          <h3>${palette.name}</h3>
        </div>
        <div class="palette-card-actions">
          <md-icon-button class="copy-palette-btn" title="Copy Palette JSON" data-palette="${palette.name}">
            <md-icon>content_copy</md-icon>
          </md-icon-button>
          <md-icon-button class="delete-palette-btn" title="Delete Palette" data-palette="${palette.name}">
            <md-icon>delete</md-icon>
          </md-icon-button>
        </div>
      </div>

      <div class="palette-color-input">
        <input type="color" class="palette-color-picker" value="${palette.base}" data-palette="${palette.name}">
        <md-outlined-text-field
          class="palette-hex-input"
          label="Base Color"
          value="${palette.base}"
          data-palette="${palette.name}"
          style="flex: 1;"
        ></md-outlined-text-field>
        <md-filled-button class="generate-palette-btn" data-palette="${palette.name}">
          <md-icon slot="icon">auto_fix_high</md-icon>
          Generate
        </md-filled-button>
      </div>

      <div class="palette-gradient-strip" style="${gradientStyle}" data-palette="${palette.name}" title="Click to expand"></div>

      ${hasTones ? createTonesExpandedHTML(palette, tonesInUse) : '<p style="font-size: 0.875rem; color: var(--md-sys-color-on-surface-variant);">Click "Generate" to create the full 0-100 tone palette.</p>'}
    </div>
  `;
}

/**
 * Create HTML for expanded tone swatches
 * @param {Object} palette - Palette object
 * @param {Set} tonesInUse - Set of tone numbers that are in use
 * @returns {string} HTML string
 */
function createTonesExpandedHTML(palette, tonesInUse) {
  const swatches = [];

  for (let tone = 0; tone <= 100; tone++) {
    const hex = palette.tones[tone];
    const textColor = getContrastingTextColor(hex);
    const inUseClass = tonesInUse.has(tone) ? 'in-use' : '';

    swatches.push(`
      <div class="tone-swatch ${inUseClass}"
           style="background-color: ${hex}; color: ${textColor};"
           data-tone="${tone}"
           data-hex="${hex}"
           data-palette="${palette.name}"
           title="Tone ${tone}: ${hex}">
        <span class="tooltip">${hex}</span>
      </div>
    `);
  }

  return `
    <div class="palette-tones-expanded" data-palette="${palette.name}">
      ${swatches.join('')}
    </div>
  `;
}

/**
 * Get set of tones that are currently used in semantic mappings
 * @param {string} paletteName - Name of the palette
 * @param {Object} state - Application state
 * @returns {Set<number>} Set of tone numbers
 */
function getTonesInUse(paletteName, state) {
  const tones = new Set();

  for (const mode of ['light', 'dark']) {
    for (const mapping of Object.values(state.semanticMapping[mode])) {
      if (mapping.palette === paletteName) {
        tones.add(mapping.tone);
      }
    }
  }

  return tones;
}

/**
 * Setup event handlers for a palette card
 * @param {HTMLElement} container - Container element
 * @param {string} paletteName - Palette name
 * @param {Object} state - Application state
 * @param {Function} onStateChange - State change callback
 */
function setupPaletteCardEvents(container, paletteName, state, onStateChange) {
  const card = container.querySelector(`[data-palette="${paletteName}"].palette-card`);
  if (!card) return;

  // Color picker change
  const colorPicker = card.querySelector('.palette-color-picker');
  if (colorPicker) {
    colorPicker.addEventListener('input', (e) => {
      const hexInput = card.querySelector('.palette-hex-input');
      if (hexInput) {
        hexInput.value = e.target.value;
      }
      state.palettes[paletteName].base = e.target.value;
    });
  }

  // Hex input change
  const hexInput = card.querySelector('.palette-hex-input');
  if (hexInput) {
    hexInput.addEventListener('change', (e) => {
      const value = e.target.value;
      if (/^#?[A-Fa-f0-9]{6}$/.test(value)) {
        const hex = value.startsWith('#') ? value : `#${value}`;
        state.palettes[paletteName].base = hex;
        colorPicker.value = hex;
      }
    });
  }

  // Generate button
  const generateBtn = card.querySelector('.generate-palette-btn');
  if (generateBtn) {
    generateBtn.addEventListener('click', () => {
      const palette = state.palettes[paletteName];
      const generated = generateFullPalette(palette.base, paletteName);
      state.palettes[paletteName] = generated;
      onStateChange('paletteGenerated', { paletteName });
    });
  }

  // Gradient strip click to expand
  const gradientStrip = card.querySelector('.palette-gradient-strip');
  if (gradientStrip) {
    gradientStrip.addEventListener('click', () => {
      const expanded = card.querySelector('.palette-tones-expanded');
      if (expanded) {
        expanded.classList.toggle('visible');
      }
    });
  }

  // Tone swatch clicks
  const swatches = card.querySelectorAll('.tone-swatch');
  swatches.forEach(swatch => {
    swatch.addEventListener('click', (e) => {
      e.stopPropagation();
      const hex = swatch.dataset.hex;
      const tone = swatch.dataset.tone;
      copyHexColor(hex, `${paletteName}-${tone}`);
    });
  });

  // Copy palette button
  const copyBtn = card.querySelector('.copy-palette-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const palette = state.palettes[paletteName];
      if (!palette.tones || Object.keys(palette.tones).length === 0) {
        showToast('Please generate the palette first', 'error');
        return;
      }

      const exportData = createPaletteExportData(palette);
      copyJSON(exportData, `${paletteName} palette`);
    });
  }

  // Delete button
  const deleteBtn = card.querySelector('.delete-palette-btn');
  if (deleteBtn) {
    deleteBtn.addEventListener('click', () => {
      showDeleteConfirmDialog(paletteName, state);
    });
  }
}

/**
 * Create export data for a single palette
 * @param {Object} palette - Palette object
 * @returns {Object} Export data object
 */
function createPaletteExportData(palette) {
  const data = {};

  for (let tone = 0; tone <= 100; tone++) {
    const tokenName = `${palette.name}-${tone}`;
    data[tokenName] = {
      value: palette.tones[tone],
      type: 'color'
    };
  }

  return data;
}

/**
 * Setup add palette dialog
 * @param {Object} state - Application state
 * @param {Function} onStateChange - State change callback
 * @param {HTMLElement} container - Container element
 */
function setupAddPaletteDialog(state, onStateChange, container) {
  const dialog = document.getElementById('addPaletteDialog');
  const addBtn = document.getElementById('addPaletteBtn');
  const nameInput = document.getElementById('newPaletteName');
  const colorInput = document.getElementById('newPaletteColor');
  const colorPicker = document.getElementById('newPaletteColorPicker');
  const createBtn = document.getElementById('createPaletteBtn');

  if (!dialog || !addBtn) return;

  // Open dialog
  addBtn.addEventListener('click', () => {
    // Reset form
    if (nameInput) nameInput.value = '';
    if (colorInput) colorInput.value = '#6750A4';
    if (colorPicker) colorPicker.value = '#6750A4';
    dialog.show();
  });

  // Sync color picker with text input
  if (colorPicker && colorInput) {
    colorPicker.addEventListener('input', (e) => {
      colorInput.value = e.target.value;
    });

    colorInput.addEventListener('change', (e) => {
      if (/^#?[A-Fa-f0-9]{6}$/.test(e.target.value)) {
        const hex = e.target.value.startsWith('#') ? e.target.value : `#${e.target.value}`;
        colorPicker.value = hex;
      }
    });
  }

  // Handle dialog close
  dialog.addEventListener('close', () => {
    if (dialog.returnValue === 'create') {
      const name = toKebabCase(nameInput.value);
      const baseColor = colorInput.value.startsWith('#') ? colorInput.value : `#${colorInput.value}`;

      // Validate
      const validation = validatePaletteData(name, baseColor, state.palettes);
      if (!validation.valid) {
        showToast(validation.errors[0], 'error');
        dialog.show(); // Reopen dialog
        return;
      }

      // Generate and add palette
      const newPalette = generateFullPalette(baseColor, name);
      state.palettes[name] = newPalette;
      onStateChange('paletteAdded', { paletteName: name });
    }
  });
}

/**
 * Setup delete confirmation dialog
 * @param {Object} state - Application state
 * @param {Function} onStateChange - State change callback
 * @param {HTMLElement} container - Container element
 */
let pendingDeletePalette = null;

function setupDeleteConfirmDialog(state, onStateChange, container) {
  const dialog = document.getElementById('deleteConfirmDialog');
  const confirmBtn = document.getElementById('confirmDeleteBtn');

  if (!dialog) return;

  dialog.addEventListener('close', () => {
    if (dialog.returnValue === 'delete' && pendingDeletePalette) {
      const usage = isPaletteInUse(pendingDeletePalette, state.semanticMapping);

      if (usage.inUse) {
        // Remove mappings that use this palette
        for (const { mode, role } of usage.usages) {
          // Reset to a default palette or the first available palette
          const availablePalettes = Object.keys(state.palettes).filter(p => p !== pendingDeletePalette);
          if (availablePalettes.length > 0) {
            state.semanticMapping[mode][role].palette = availablePalettes[0];
          }
        }
      }

      delete state.palettes[pendingDeletePalette];
      onStateChange('paletteDeleted', { paletteName: pendingDeletePalette });
      pendingDeletePalette = null;
    }
  });
}

/**
 * Show delete confirmation dialog
 * @param {string} paletteName - Name of palette to delete
 * @param {Object} state - Application state
 */
function showDeleteConfirmDialog(paletteName, state) {
  const dialog = document.getElementById('deleteConfirmDialog');
  const content = document.getElementById('deleteConfirmContent');

  if (!dialog || !content) return;

  pendingDeletePalette = paletteName;

  const usage = isPaletteInUse(paletteName, state.semanticMapping);
  let message = `Are you sure you want to delete the "${paletteName}" palette?`;

  if (usage.inUse) {
    message += `\n\nWarning: This palette is currently used in ${usage.usages.length} semantic color mapping(s). These mappings will be reset to another palette.`;
  }

  content.textContent = message;
  dialog.show();
}

/**
 * Update tone swatch in-use indicators
 * @param {HTMLElement} container - Container element
 * @param {Object} state - Application state
 */
export function updateTonesInUseIndicators(container, state) {
  const cards = container.querySelectorAll('.palette-card');

  cards.forEach(card => {
    const paletteName = card.dataset.palette;
    const tonesInUse = getTonesInUse(paletteName, state);

    const swatches = card.querySelectorAll('.tone-swatch');
    swatches.forEach(swatch => {
      const tone = parseInt(swatch.dataset.tone, 10);
      if (tonesInUse.has(tone)) {
        swatch.classList.add('in-use');
      } else {
        swatch.classList.remove('in-use');
      }
    });
  });
}
