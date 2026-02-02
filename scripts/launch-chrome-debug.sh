#!/bin/bash

# Script to launch Chrome with remote debugging for visual testing
# This script is for macOS. See VISUAL_TESTING.md for other platforms.

echo "🔧 Starting Chrome with remote debugging..."
/Applications/Google\ Chrome.app/Contents/MacOS/Google\ Chrome \
  --remote-debugging-port=9222 \
  --user-data-dir=/tmp/chrome-debug \
  --disable-extensions \
  --no-first-run \
  --no-default-browser-check \
  http://localhost:3001 &

CHROME_PID=$!
echo "✅ Chrome started (PID: $CHROME_PID) with remote debugging on port 9222"
echo "📊 DevTools Protocol endpoint: http://localhost:9222/json"
echo ""
echo "To stop Chrome, run: kill $CHROME_PID"
echo ""
echo "Now you can use GitHub Copilot with Chrome DevTools MCP for visual testing!"
