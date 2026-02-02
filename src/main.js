/**
 * Material Design 2 Color System Testbed
 * Main Application Entry Point
 */

// Import Material Web components
import '@material/web/all.js';
import '@material/web/icon/icon.js';

// Import utilities
import { generateFullPalette } from './utils/hsluv-generator.js';
import { applyTheme, SEMANTIC_ROLES } from './utils/theme-applier.js';
import { showToast } from './utils/clipboard.js';

// Import components
import { initShowcase } from './components/showcase.js';
import { initPaletteManager, renderPaletteList, updateTonesInUseIndicators } from './components/palette-manager.js';
import { initSemanticMapper, renderSemanticMappings, updateSemanticPreviews, DEFAULT_MAPPINGS } from './components/semantic-mapper.js';
import { initExportManager } from './components/export-manager.js';

/**
 * Application State
 */
const state = {
  // User-created palettes
  palettes: {},

  // Semantic color mappings for light and dark modes
  semanticMapping: {
    light: {},
    dark: {}
  },

  // Current display mode
  currentMode: 'light',

  // Current editing mode for semantic mappings
  mappingEditMode: 'light',

  // Undo/redo history
  history: [],
  historyIndex: -1,
  maxHistorySize: 50
};

/**
 * Default palette configurations
 */
const DEFAULT_PALETTES = [
  { name: 'digital-blue', base: '#6750A4' },
  { name: 'brand-purple', base: '#625B71' },
  { name: 'warm-coral', base: '#7D5260' },
  { name: 'neutral-gray', base: '#67616f' },
  { name: 'alert-red', base: '#B3261E' }
];

/**
 * Initialize the application
 */
function initApp() {
  // Load state from localStorage or initialize defaults
  loadState();

  // Initialize components
  const showcaseContainer = document.getElementById('showcaseContent');
  const paletteListContainer = document.getElementById('paletteList');
  const semanticMappingContainer = document.getElementById('semanticMappingList');

  if (showcaseContainer) {
    initShowcase(showcaseContainer);
  }

  if (paletteListContainer) {
    initPaletteManager(paletteListContainer, state, handleStateChange);
  }

  if (semanticMappingContainer) {
    initSemanticMapper(semanticMappingContainer, state, handleStateChange);
  }

  initExportManager(state);

  // Setup theme mode toggle
  setupThemeModeToggle();

  // Setup split pane resizer
  setupSplitPaneResizer();

  // Setup preset event listener
  setupPresetListener();

  // Setup keyboard shortcuts
  setupKeyboardShortcuts();

  // Apply initial theme
  applyTheme(state, state.currentMode);

  // Save initial state to history
  saveToHistory();
}

/**
 * Load state from localStorage or initialize with defaults
 */
function loadState() {
  const savedState = localStorage.getItem('materialColorSystemState');

  if (savedState) {
    try {
      const parsed = JSON.parse(savedState);

      // Restore palettes
      if (parsed.palettes) {
        state.palettes = parsed.palettes;
      }

      // Restore semantic mappings
      if (parsed.semanticMapping) {
        state.semanticMapping = parsed.semanticMapping;
      }

      // Restore mode
      if (parsed.currentMode) {
        state.currentMode = parsed.currentMode;
      }

      console.log('State restored from localStorage');
    } catch (e) {
      console.error('Failed to parse saved state:', e);
      initializeDefaultState();
    }
  } else {
    initializeDefaultState();
  }

  // Ensure all semantic roles have mappings
  ensureCompleteMappings();
}

/**
 * Initialize state with default values
 */
function initializeDefaultState() {
  // Generate default palettes
  DEFAULT_PALETTES.forEach(({ name, base }) => {
    state.palettes[name] = generateFullPalette(base, name);
  });

  // Initialize semantic mappings with defaults
  state.semanticMapping.light = JSON.parse(JSON.stringify(DEFAULT_MAPPINGS.light));
  state.semanticMapping.dark = JSON.parse(JSON.stringify(DEFAULT_MAPPINGS.dark));
}

/**
 * Ensure all semantic roles have mappings
 */
function ensureCompleteMappings() {
  ['light', 'dark'].forEach(mode => {
    SEMANTIC_ROLES.forEach(role => {
      if (!state.semanticMapping[mode][role]) {
        state.semanticMapping[mode][role] = { ...DEFAULT_MAPPINGS[mode][role] };
      }
    });
  });
}

/**
 * Save state to localStorage
 */
function saveState() {
  const stateToSave = {
    palettes: state.palettes,
    semanticMapping: state.semanticMapping,
    currentMode: state.currentMode
  };

  localStorage.setItem('materialColorSystemState', JSON.stringify(stateToSave));
}

/**
 * Save current state to history for undo/redo
 */
function saveToHistory() {
  const snapshot = JSON.stringify({
    palettes: state.palettes,
    semanticMapping: state.semanticMapping
  });

  // Remove any redo states
  if (state.historyIndex < state.history.length - 1) {
    state.history = state.history.slice(0, state.historyIndex + 1);
  }

  // Add new state
  state.history.push(snapshot);

  // Limit history size
  if (state.history.length > state.maxHistorySize) {
    state.history.shift();
  } else {
    state.historyIndex++;
  }
}

/**
 * Undo last change
 */
function undo() {
  if (state.historyIndex > 0) {
    state.historyIndex--;
    restoreFromHistory();
    showToast('Undone', 'info');
  }
}

/**
 * Redo last undone change
 */
function redo() {
  if (state.historyIndex < state.history.length - 1) {
    state.historyIndex++;
    restoreFromHistory();
    showToast('Redone', 'info');
  }
}

/**
 * Restore state from history
 */
function restoreFromHistory() {
  const snapshot = JSON.parse(state.history[state.historyIndex]);
  state.palettes = snapshot.palettes;
  state.semanticMapping = snapshot.semanticMapping;

  // Re-render everything
  refreshUI();
  applyTheme(state, state.currentMode);
  saveState();
}

/**
 * Handle state changes from components
 * @param {string} changeType - Type of change
 * @param {Object} details - Change details
 */
function handleStateChange(changeType, details) {
  console.log('State change:', changeType, details);

  switch (changeType) {
    case 'paletteGenerated':
    case 'paletteAdded':
    case 'paletteDeleted':
      refreshPaletteUI();
      refreshSemanticUI();
      break;

    case 'semanticMappingChanged':
    case 'semanticMappingReset':
    case 'allMappingsReset':
      refreshSemanticUI();
      break;

    default:
      refreshUI();
  }

  // Apply theme with new colors
  applyTheme(state, state.currentMode);

  // Save state
  saveState();
  saveToHistory();
}

/**
 * Refresh all UI components
 */
function refreshUI() {
  refreshPaletteUI();
  refreshSemanticUI();
}

/**
 * Refresh palette manager UI
 */
function refreshPaletteUI() {
  const paletteListContainer = document.getElementById('paletteList');
  if (paletteListContainer) {
    renderPaletteList(paletteListContainer, state, handleStateChange);
  }
}

/**
 * Refresh semantic mapper UI
 */
function refreshSemanticUI() {
  const semanticMappingContainer = document.getElementById('semanticMappingList');
  if (semanticMappingContainer) {
    renderSemanticMappings(semanticMappingContainer, state, state.mappingEditMode, handleStateChange);
  }

  // Update palette in-use indicators
  const paletteListContainer = document.getElementById('paletteList');
  if (paletteListContainer) {
    updateTonesInUseIndicators(paletteListContainer, state);
  }
}

/**
 * Setup theme mode toggle (light/dark for display)
 */
function setupThemeModeToggle() {
  const toggle = document.getElementById('themeModeToggle');
  if (!toggle) return;

  const buttons = toggle.querySelectorAll('md-outlined-segmented-button');
  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const mode = button.dataset.mode;
      buttons.forEach(b => b.selected = b === button);

      state.currentMode = mode;
      applyTheme(state, mode);
      saveState();

      // Also update the mapping edit mode toggle to match
      const mappingToggle = document.getElementById('mappingModeToggle');
      if (mappingToggle) {
        const mappingButtons = mappingToggle.querySelectorAll('md-outlined-segmented-button');
        mappingButtons.forEach(b => b.selected = b.dataset.mode === mode);
        state.mappingEditMode = mode;
        refreshSemanticUI();
      }
    });
  });

  // Set initial selection
  const initialButton = toggle.querySelector(`[data-mode="${state.currentMode}"]`);
  if (initialButton) {
    buttons.forEach(b => b.selected = b === initialButton);
  }
}

/**
 * Setup split pane resizer
 */
function setupSplitPaneResizer() {
  const divider = document.getElementById('panelDivider');
  const leftPanel = document.querySelector('.left-panel');
  const rightPanel = document.querySelector('.right-panel');

  if (!divider || !leftPanel || !rightPanel) return;

  let isResizing = false;

  divider.addEventListener('mousedown', (e) => {
    isResizing = true;
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
  });

  document.addEventListener('mousemove', (e) => {
    if (!isResizing) return;

    const containerWidth = leftPanel.parentElement.offsetWidth;
    const dividerWidth = divider.offsetWidth;
    const minWidth = 350;

    let leftWidth = e.clientX;
    let rightWidth = containerWidth - leftWidth - dividerWidth;

    // Apply minimum widths
    if (leftWidth < minWidth) {
      leftWidth = minWidth;
      rightWidth = containerWidth - leftWidth - dividerWidth;
    }
    if (rightWidth < minWidth) {
      rightWidth = minWidth;
      leftWidth = containerWidth - rightWidth - dividerWidth;
    }

    leftPanel.style.width = `${leftWidth}px`;
    rightPanel.style.width = `${rightWidth}px`;
  });

  document.addEventListener('mouseup', () => {
    isResizing = false;
    document.body.style.cursor = '';
    document.body.style.userSelect = '';
  });
}

/**
 * Setup preset theme listener
 */
function setupPresetListener() {
  document.addEventListener('applyPreset', (e) => {
    const { presetName, preset } = e.detail;

    // Update palette base colors and regenerate
    Object.entries(preset.palettes).forEach(([name, baseColor]) => {
      if (state.palettes[name]) {
        state.palettes[name] = generateFullPalette(baseColor, name);
      } else {
        // Create new palette if it doesn't exist
        state.palettes[name] = generateFullPalette(baseColor, name);
      }
    });

    // Refresh UI
    refreshUI();
    applyTheme(state, state.currentMode);
    saveState();
    saveToHistory();
  });
}

/**
 * Setup keyboard shortcuts
 */
function setupKeyboardShortcuts() {
  document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Z = Undo
    if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
      e.preventDefault();
      undo();
    }

    // Ctrl/Cmd + Shift + Z or Ctrl/Cmd + Y = Redo
    if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) {
      e.preventDefault();
      redo();
    }

    // Ctrl/Cmd + D = Toggle dark mode
    if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
      e.preventDefault();
      const newMode = state.currentMode === 'light' ? 'dark' : 'light';
      state.currentMode = newMode;

      // Update toggle buttons
      const toggle = document.getElementById('themeModeToggle');
      if (toggle) {
        const buttons = toggle.querySelectorAll('md-outlined-segmented-button');
        buttons.forEach(b => b.selected = b.dataset.mode === newMode);
      }

      applyTheme(state, newMode);
      saveState();
    }
  });
}

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

// Export state for debugging
window.__colorSystemState = state;
