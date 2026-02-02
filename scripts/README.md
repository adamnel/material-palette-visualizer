# Visual Testing Scripts

Scripts for capturing screenshots and validating Material Web component styling using Chrome DevTools Protocol.

## Quick Start

1. **Start dev server:**
   ```bash
   npm run dev
   ```

2. **Launch Chrome with debugging:**
   ```bash
   ./scripts/launch-chrome-debug.sh
   ```
   ✨ Chrome automatically loads `http://localhost:3001`

3. **Run visual tests:**
   ```bash
   node scripts/visual-test.js
   ```

## Scripts

### `visual-test.js` (Primary Script)
Comprehensive visual testing tool that captures screenshots and analyzes component styling.

**Usage:**
```bash
# Full page screenshot with analysis
node scripts/visual-test.js

# Capture specific element
node scripts/visual-test.js --selector "md-filled-button"

# Analyze existing screenshot
node scripts/visual-test.js --analyze-only screenshots/test.png

# Custom filename
node scripts/visual-test.js --filename my-test.png

# Custom wait time (ms)
node scripts/visual-test.js --wait 2000
```

**Features:**
- Captures screenshots via Chrome DevTools Protocol
- Analyzes Material Design color palette
- Inspects component properties (padding, colors, tokens)
- Validates expected styling is present
- Exit codes: 0 = pass, 1 = fail/error

### `capture-screenshot.js`
Standalone screenshot capture utility.

**Usage:**
```bash
# Full page
node scripts/capture-screenshot.js

# Specific element
node scripts/capture-screenshot.js -s "md-filled-button" -f button.png
```

### `analyze-screenshot.py`
Python script for analyzing screenshot colors.

**Usage:**
```bash
python3 scripts/analyze-screenshot.py screenshots/test.png
```

### `launch-chrome-debug.sh`
Helper script to launch Chrome with remote debugging enabled.

**Usage:**
```bash
./scripts/launch-chrome-debug.sh
```

## Requirements

- **Node.js**: chrome-remote-interface package
- **Python 3**: Pillow (PIL) package
- **Chrome**: Running with `--remote-debugging-port=9222`

## Installation

```bash
# Install Node dependencies
npm install

# Install Python dependencies
pip3 install Pillow
```

## Typical Workflow

1. **Start Chrome with debugging:**
   ```bash
   /Applications/Google\ Chrome.app/Contents/MacOS/Google\ Chrome \
     --remote-debugging-port=9222 \
     "http://localhost:3001"
   ```

2. **Run visual tests:**
   ```bash
   # Test full page
   node scripts/visual-test.js

   # Test specific components
   node scripts/visual-test.js --selector "md-filled-button:first-of-type"
   ```

3. **Review screenshots:**
   Screenshots are saved to `screenshots/` directory with timestamps.

## CI/CD Integration

The `visual-test.js` script returns proper exit codes:
- `0` = Tests passed (expected colors found)
- `1` = Tests failed or error occurred

Example GitHub Actions workflow:
```yaml
- name: Visual Tests
  run: |
    # Start Chrome headless
    google-chrome --headless --remote-debugging-port=9222 &
    
    # Wait for server
    npm run dev &
    npx wait-on http://localhost:3001
    
    # Run visual tests
    node scripts/visual-test.js
```

## Troubleshooting

**"Connection refused" errors:**
- Ensure Chrome is running with `--remote-debugging-port=9222`
- Check that dev server is running on expected port

**"Element not found" errors:**
- Increase wait time: `--wait 3000`
- Verify selector matches actual page structure
- Check browser console for JavaScript errors

**Python analysis fails:**
- Ensure Pillow is installed: `pip3 install Pillow`
- Check screenshot file permissions

## Output

Screenshots are saved to `screenshots/` with analysis output:
- Color detection results
- Component dimension verification
- Token validation
- Pass/fail status
