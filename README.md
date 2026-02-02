# Material Palette Visualizer

A comprehensive Material Design 2 color system testbed featuring [@material/web](https://github.com/material-components/material-web) components with HSLuv-based palette generation.

## Overview

This application provides a split-pane interface for:
- **Left Panel**: Component showcase displaying all Material Web components
- **Right Panel**: Interactive palette editor with semantic color mapping

## Features

### Color System
- **HSLuv Color Generation**: Perceptually uniform color palettes
- **Material Design 2**: Full implementation of MD2 color system
- **Semantic Roles**: Primary, Secondary, Tertiary, Error, Surface variations
- **Tonal Palettes**: Complete 0-100 tone scales for each color
- **Live Preview**: Real-time component updates as colors change

### Component Showcase
160+ Material Web components across 8 categories:
- **Actions**: Buttons (5 types), FABs (4 variants), Icon Buttons (4 types)
- **Communication**: Badges, Progress Indicators (linear & circular)
- **Containment**: Cards (elevated, filled, outlined), Dividers
- **Navigation**: Tabs (primary & secondary), Segmented Buttons
- **Selection**: Checkboxes, Radio Buttons, Switches, Sliders, Chips (4 types)
- **Text Input**: Text Fields (filled & outlined), Selects (2 types)
- **Dialogs**: Modal dialogs with actions
- **Color Tokens**: Complete system color token visualization

### Palette Management
- Create unlimited custom palettes
- Edit base colors with visual color picker
- Export palettes to:
  - CSS Custom Properties
  - JSON configuration
  - JavaScript theme objects
  - SCSS variables
- Import/export palette sets
- Undo/Redo support
- Contrast ratio validation

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/material-palette-visualizer.git
cd material-palette-visualizer

# Install dependencies
npm install
```

### Development

```bash
# Start dev server (Vite)
npm run dev

# Open http://localhost:3001 in your browser
```

### Build

```bash
# Production build
npm run build

# Preview production build
npm run preview
```

## Visual Testing

The project includes Chrome DevTools Protocol integration for automated screenshot capture and visual validation.

### Setup

1. **Launch Chrome with debugging**:
   ```bash
   ./scripts/launch-chrome-debug.sh
   ```

2. **Start the dev server**:
   ```bash
   npm run dev
   ```

3. **Capture screenshots**:
   ```bash
   # Full viewport
   npm run screenshot:full
   
   # Component showcase area
   npm run screenshot:showcase
   
   # Custom element
   node scripts/capture-screenshot.js --selector ".your-selector" -f output.png
   ```

See [CHROME_SCREENSHOT_GUIDE.md](./CHROME_SCREENSHOT_GUIDE.md) for complete documentation.

## Project Structure

```
material-palette-visualizer/
├── src/
│   ├── index.html           # Main HTML entry point
│   ├── main.js              # Application initialization
│   ├── styles.css           # Global styles & Material Web tokens
│   ├── components/
│   │   ├── showcase.js      # Component gallery renderer
│   │   ├── palette-manager.js   # Palette CRUD operations
│   │   ├── semantic-mapper.js   # Color role assignments
│   │   └── export-manager.js    # Export functionality
│   └── utils/
│       ├── hsluv-generator.js   # HSLuv palette generation
│       ├── theme-applier.js     # CSS custom property updates
│       ├── clipboard.js         # Copy/paste utilities
│       └── validators.js        # Color validation
├── scripts/
│   ├── capture-screenshot.js    # Chrome DevTools screenshot tool
│   └── launch-chrome-debug.sh   # Chrome debugging launcher
├── screenshots/                 # Visual test captures
├── package.json
├── vite.config.js
└── Documentation files (*.md)
```

## Material Web Component Integration

This project uses all Material Web components configured via CSS custom properties:

```css
/* Example: Button token configuration */
md-filled-button {
  --md-filled-button-container-color: var(--md-sys-color-primary);
  --md-filled-button-label-text-color: var(--md-sys-color-on-primary);
  /* ...additional state tokens... */
}
```

All 27+ component types are fully themed to respond to palette changes in real-time.

## Technology Stack

- **Framework**: Vanilla JavaScript (ESM)
- **Build Tool**: [Vite](https://vitejs.dev/) v5
- **Components**: [@material/web](https://github.com/material-components/material-web) v2.0
- **Colors**: [HSLuv](https://www.hsluv.org/) v1.0
- **Testing**: Chrome DevTools Protocol via [chrome-remote-interface](https://github.com/cyrus-and/chrome-remote-interface)

## Documentation

- [scripts/README.md](./scripts/README.md) - Comprehensive visual testing guide
- [scripts/QUICK_START.md](./scripts/QUICK_START.md) - Quick reference for common testing tasks

## Important Notes

### CSS Reset and Material Web Components

The application uses a CSS reset that **excludes Material Web components** to preserve their default styling:

```css
/* Reset - but exclude Material Web web components (md-* elements) */
*:not(:is(md-filled-button, md-outlined-button, ...)) {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
```

⚠️ **Warning**: Universal CSS resets like `* { padding: 0; }` will break Material Web component spacing. Material Web components use `:host` padding which must not be overridden.

## Development Workflow

### Making Style Changes

1. Ensure Chrome is running with debugging: `./scripts/launch-chrome-debug.sh`
2. Start dev server: `npm run dev`
3. Capture "before" screenshot: `npm run screenshot:showcase`
4. Make changes to `src/styles.css`
5. Wait for Vite HMR to apply changes (~2 seconds)
6. Capture "after" screenshot: `npm run screenshot:showcase`
7. Compare screenshots for visual validation

### Adding Components

1. Add component HTML in `src/components/showcase.js`
2. Add component tokens in `src/styles.css`
3. Test with various palette configurations
4. Capture screenshots for documentation

### Creating Palettes

1. Click "Add Palette" in the right panel
2. Choose a base color
3. Adjust tonal mappings for semantic roles
4. Export palette configuration
5. Save to version control or share with team

## Browser Support

- Chrome/Edge 119+
- Safari 17+
- Firefox 119+

**Note**: Material Web components require modern browser features including:
- CSS Shadow Parts
- Custom Elements v1
- ES Modules

## Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes with appropriate documentation
4. Test thoroughly (including visual tests)
5. Submit a pull request

## License

[MIT License](LICENSE) - See LICENSE file for details

## Acknowledgments

- [Material Design](https://m3.material.io/) by Google
- [@material/web](https://github.com/material-components/material-web) component library
- [HSLuv](https://www.hsluv.org/) color space
- [Vite](https://vitejs.dev/) build tool

## Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Check existing documentation in the docs/ folder
- Review the component validation report for implementation details

---

**Current Status**: ✅ Fully functional with comprehensive visual testing infrastructure

Last Updated: February 2, 2026
