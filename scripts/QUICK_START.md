# Visual Testing - Quick Start

## Prerequisites
```bash
# Ensure dependencies are installed
npm install
pip3 install Pillow
```

## Basic Usage

### 1. Start Dev Server
```bash
npm run dev
# Server runs on http://localhost:3001
```

### 2. Start Chrome with Debugging
```bash
./scripts/launch-chrome-debug.sh
# OR manually:
/Applications/Google\ Chrome.app/Contents/MacOS/Google\ Chrome \
  --remote-debugging-port=9222 \
  "http://localhost:3001"
```

### 3. Run Visual Tests

**Full page test:**
```bash
npm run test:visual
```

**Test specific button:**
```bash
npm run test:visual:button
```

**Custom selector:**
```bash
node scripts/visual-test.js --selector "md-outlined-button"
```

**Analyze existing screenshot:**
```bash
node scripts/visual-test.js --analyze-only screenshots/test.png
```

## Expected Output

✓ **PASS** = Green checkmark, exit code 0, expected colors detected
✗ **FAIL** = Red X, exit code 1, colors not found or error occurred

## Troubleshooting

**Connection refused:**
- Chrome not runn- Chrome not runn- Chrome no Che- Chrome not ru available: `lsof -i:9222`

**Element not foun**Elem Increase wait time: `--wait 30**Element  not f**Element not foun*No co*ors det**Element  C**Element not foun**Elem Increase wai console for errors
- Verify Material Web componen- Verify Material Web componented

- `screenshot- `screenshot- `screenshot- `screenshot- `screenshot- `screenshs - `screenshot- `screensho/CD integration
