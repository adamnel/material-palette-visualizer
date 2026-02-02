#!/usr/bin/env node

/**
 * Visual Testing Script
 * Captures screenshots and analyzes Material Web component styling
 * 
 * Usage:
 *   node visual-test.js                          # Full page screenshot + analysis
 *   node visual-test.js --selector "md-filled-button"  # Specific element
 *   node visual-test.js --analyze-only screenshot.png  # Analyze existing screenshot
 */

import CDP from 'chrome-remote-interface';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Parse command line arguments
const args = process.argv.slice(2);
const options = {
  port: 9222,
  outputPath: path.join(__dirname, '../screenshots'),
  filename: `test-${Date.now()}.png`,
  selector: null,
  analyzeOnly: null,
  waitFor: 1000
};

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--selector' || args[i] === '-s') {
    options.selector = args[++i];
  } else if (args[i] === '--filename' || args[i] === '-f') {
    options.filename = args[++i];
  } else if (args[i] === '--analyze-only' || args[i] === '-a') {
    options.analyzeOnly = args[++i];
  } else if (args[i] === '--wait' || args[i] === '-w') {
    options.waitFor = parseInt(args[++i]);
  }
}

/**
 * Capture screenshot from Chrome DevTools Protocol
 */
async function captureScreenshot() {
  let client;

  try {
    console.log('Connecting to Chrome DevTools...');
    client = await CDP({ port: options.port });

    const { Page, Runtime, DOM } = client;

    await Page.enable();
    await DOM.enable();
    await Runtime.enable();

    // Wait for page to be ready
    await new Promise(resolve => setTimeout(resolve, options.waitFor));

    let clip = null;

    // If selector provided, get element bounds
    if (options.selector) {
      console.log(`Finding element: ${options.selector}`);
      
      const { root } = await DOM.getDocument();
      const { nodeId } = await DOM.querySelector({
        nodeId: root.nodeId,
        selector: options.selector
      });

      if (nodeId) {
        const { model } = await DOM.getBoxModel({ nodeId });
        const [x, y, , , x2, y2] = model.border;
        
        clip = {
          x: Math.round(x),
          y: Math.round(y),
          width: Math.round(x2 - x),
          height: Math.round(y2 - y),
          scale: 1
        };
        
        console.log(`Element found at: x=${clip.x}, y=${clip.y}, width=${clip.width}, height=${clip.height}`);
      } else {
        console.log(`Element not found: ${options.selector}`);
      }
    }

    // Capture screenshot
    console.log('Capturing screenshot...');
    const screenshotParams = { format: 'png' };
    if (clip) {
      screenshotParams.clip = clip;
    }
    const screenshot = await Page.captureScreenshot(screenshotParams);

    // Ensure output directory exists
    if (!fs.existsSync(options.outputPath)) {
      fs.mkdirSync(options.outputPath, { recursive: true });
    }

    // Save screenshot
    const outputFile = path.join(options.outputPath, options.filename);
    fs.writeFileSync(outputFile, Buffer.from(screenshot.data, 'base64'));
    
    console.log(`✓ Screenshot saved to: ${outputFile}`);
    return outputFile;

  } catch (error) {
    console.error('Error capturing screenshot:', error.message);
    throw error;
  } finally {
    if (client) {
      await client.close();
    }
  }
}

/**
 * Analyze screenshot for Material Design colors and component validation
 */
async function analyzeScreenshot(imagePath) {
  console.log('\n' + '='.repeat(70));
  console.log('Screenshot Analysis');
  console.log('='.repeat(70));
  
  try {
    const analyzeScript = path.join(__dirname, 'analyze-screenshot.py');
    const result = execSync(`python3 "${analyzeScript}" "${imagePath}"`, {
      encoding: 'utf-8'
    });
    console.log(result);
    
    // Return analysis results
    return {
      hasExpectedColors: result.includes('✓ PRIMARY PURPLE COLOR DETECTED'),
      output: result
    };
  } catch (error) {
    console.error('Analysis failed:', error.message);
    return {
      hasExpectedColors: false,
      output: error.message
    };
  }
}

/**
 * Inspect component properties via CDP
 */
async function inspectComponent(selector) {
  let client;
  
  try {
    client = await CDP({ port: options.port });
    const { Runtime } = client;
    
    await Runtime.enable();
    
    const { result } = await Runtime.evaluate({
      expression: `
        const element = document.querySelector('${selector}');
        if (!element) {
          JSON.stringify({ error: 'Element not found' });
        } else {
          const styles = getComputedStyle(element);
          const rect = element.getBoundingClientRect();
          
          JSON.stringify({
            tag: element.tagName.toLowerCase(),
            text: element.textContent?.trim() || '',
            dimensions: {
              width: rect.width,
              height: rect.height
            },
            padding: {
              left: styles.paddingLeft,
              right: styles.paddingRight,
              top: styles.paddingTop,
              bottom: styles.paddingBottom
            },
            colors: {
              background: styles.backgroundColor,
              color: styles.color
            },
            tokens: {
              leading: styles.getPropertyValue('--md-filled-button-leading-space') || 'N/A',
              trailing: styles.getPropertyValue('--md-filled-button-trailing-space') || 'N/A'
            }
          }, null, 2);
        }
      `,
      returnByValue: false
    });
    
    if (result.value) {
      console.log('\nComponent Inspection:');
      console.log(result.value);
      return JSON.parse(result.value);
    }
    
    return null;
  } catch (error) {
    console.error('Inspection failed:', error.message);
    return null;
  } finally {
    if (client) {
      await client.close();
    }
  }
}

/**
 * Main execution
 */
async function main() {
  try {
    let imagePath;
    
    if (options.analyzeOnly) {
      // Analyze existing screenshot
      imagePath = options.analyzeOnly;
      if (!fs.existsSync(imagePath)) {
        console.error(`File not found: ${imagePath}`);
        process.exit(1);
      }
    } else {
      // Capture new screenshot
      imagePath = await captureScreenshot();
      
      // Inspect component if selector provided
      if (options.selector) {
        await inspectComponent(options.selector);
      }
    }
    
    // Analyze screenshot
    const analysis = await analyzeScreenshot(imagePath);
    
    if (analysis.hasExpectedColors) {
      console.log('\n✓ Visual test PASSED - Components are styled correctly');
      process.exit(0);
    } else {
      console.log('\n✗ Visual test FAILED - Expected styling not detected');
      process.exit(1);
    }
    
  } catch (error) {
    console.error('\n✗ Visual test ERROR:', error.message);
    process.exit(1);
  }
}

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}
