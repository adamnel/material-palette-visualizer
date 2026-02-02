#!/usr/bin/env node

/**
 * Chrome DevTools Screenshot Capture Script
 * Uses Chrome Remote Interface to capture screenshots of the running application
 */

import CDP from 'chrome-remote-interface';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function captureScreenshot(options = {}) {
  const {
    port = 9222,
    outputPath = './screenshots',
    filename = `screenshot-${Date.now()}.png`,
    fullPage = false,
    selector = null,
    waitFor = 1000
  } = options;

  let client;

  try {
    // Connect to Chrome DevTools Protocol
    client = await CDP({ port });

    const { Page, Runtime, DOM } = client;

    // Enable necessary domains
    await Page.enable();
    await DOM.enable();
    await Runtime.enable();

    // Wait for page to be ready
    await new Promise(resolve => setTimeout(resolve, waitFor));

    let clip = null;

    // If selector provided, get element bounds
    if (selector) {
      console.log(`Finding element: ${selector}`);
      
      // Get the document
      const { root } = await DOM.getDocument();
      
      // Query for the selector
      const { nodeId } = await DOM.querySelector({
        nodeId: root.nodeId,
        selector: selector
      });

      if (nodeId) {
        // Get box model for the element
        const { model } = await DOM.getBoxModel({ nodeId });
        
        if (model) {
          // Use content box (excluding padding)
          const [x1, y1, x2, y2, x3, y3, x4, y4] = model.border;
          
          clip = {
            x: x1,
            y: y1,
            width: x3 - x1,
            height: y4 - y1,
            scale: 1
          };
          
          console.log(`Element found at: x=${clip.x}, y=${clip.y}, width=${clip.width}, height=${clip.height}`);
        }
      } else {
        console.warn(`Element not found: ${selector}`);
      }
    }

    // Capture screenshot
    const screenshotOptions = {
      format: 'png',
      captureBeyondViewport: fullPage
    };

    if (clip) {
      screenshotOptions.clip = clip;
    }

    console.log('Capturing screenshot...');
    const screenshot = await Page.captureScreenshot(screenshotOptions);

    // Ensure output directory exists
    if (!fs.existsSync(outputPath)) {
      fs.mkdirSync(outputPath, { recursive: true });
    }

    // Write screenshot to file
    const fullPath = path.join(outputPath, filename);
    fs.writeFileSync(fullPath, Buffer.from(screenshot.data, 'base64'));

    console.log(`✓ Screenshot saved to: ${fullPath}`);
    return fullPath;

  } catch (error) {
    console.error('Error capturing screenshot:', error.message);
    throw error;
  } finally {
    if (client) {
      await client.close();
    }
  }
}

// CLI usage
const isMainModule = import.meta.url === `file://${process.argv[1]}`;
if (isMainModule) {
  const args = process.argv.slice(2);
  const options = {};

  // Parse command line arguments
  for (let i = 0; i < args.length; i++) {
    switch (args[i]) {
      case '--port':
      case '-p':
        options.port = parseInt(args[++i]);
        break;
      case '--output':
      case '-o':
        options.outputPath = args[++i];
        break;
      case '--filename':
      case '-f':
        options.filename = args[++i];
        break;
      case '--selector':
      case '-s':
        options.selector = args[++i];
        break;
      case '--full-page':
        options.fullPage = true;
        break;
      case '--wait':
      case '-w':
        options.waitFor = parseInt(args[++i]);
        break;
      case '--help':
      case '-h':
        console.log(`
Chrome DevTools Screenshot Capture

Usage:
  node capture-screenshot.js [options]

Options:
  -p, --port <port>         Chrome DevTools port (default: 9222)
  -o, --output <path>       Output directory (default: ./screenshots)
  -f, --filename <name>     Screenshot filename (default: screenshot-<timestamp>.png)
  -s, --selector <selector> CSS selector to capture specific element
  --full-page               Capture full page (beyond viewport)
  -w, --wait <ms>           Wait time before capture in ms (default: 1000)
  -h, --help                Show this help message

Examples:
  # Capture entire viewport
  node capture-screenshot.js

  # Capture specific element
  node capture-screenshot.js --selector ".showcase-content"

  # Capture with custom output
  node capture-screenshot.js -o ./screenshots -f buttons.png --selector ".component-group"
        `);
        process.exit(0);
    }
  }

  captureScreenshot(options)
    .then(() => process.exit(0))
    .catch((error) => {
      console.error('Failed to capture screenshot:', error);
      process.exit(1);
    });
}

export { captureScreenshot };
