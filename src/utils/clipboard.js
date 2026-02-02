/**
 * Clipboard Utilities
 * Helper functions for copying content to clipboard and showing notifications
 */

/**
 * Copy text to clipboard
 * @param {string} text - Text to copy
 * @returns {Promise<boolean>} Whether copy was successful
 */
export async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    // Fallback for older browsers
    try {
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.left = '-9999px';
      textArea.style.top = '-9999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      const successful = document.execCommand('copy');
      document.body.removeChild(textArea);
      return successful;
    } catch (fallbackErr) {
      console.error('Failed to copy to clipboard:', fallbackErr);
      return false;
    }
  }
}

/**
 * Show a toast notification
 * @param {string} message - Message to display
 * @param {string} type - 'success', 'error', or 'info'
 * @param {number} duration - Duration in milliseconds
 */
export function showToast(message, type = 'success', duration = 3000) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;

  // Add icon based on type
  const icon = document.createElement('span');
  icon.className = 'toast-icon';
  switch (type) {
    case 'success':
      icon.textContent = '';
      break;
    case 'error':
      icon.textContent = '';
      break;
    default:
      icon.textContent = '';
  }

  container.appendChild(toast);

  // Remove toast after animation
  setTimeout(() => {
    toast.remove();
  }, duration);
}

/**
 * Copy hex color to clipboard with toast notification
 * @param {string} hex - Hex color value
 * @param {string} label - Optional label for the color (e.g., "primary-40")
 */
export async function copyHexColor(hex, label = '') {
  const success = await copyToClipboard(hex);
  if (success) {
    const message = label ? `Copied ${label}: ${hex}` : `Copied ${hex}`;
    showToast(message, 'success');
  } else {
    showToast('Failed to copy to clipboard', 'error');
  }
}

/**
 * Copy JSON to clipboard with formatting
 * @param {Object} data - Data to stringify and copy
 * @param {string} label - Label for the toast message
 */
export async function copyJSON(data, label = 'JSON') {
  const jsonString = JSON.stringify(data, null, 2);
  const success = await copyToClipboard(jsonString);
  if (success) {
    showToast(`${label} copied to clipboard`, 'success');
  } else {
    showToast(`Failed to copy ${label}`, 'error');
  }
}

/**
 * Copy CSS to clipboard
 * @param {string} css - CSS string to copy
 */
export async function copyCSS(css) {
  const success = await copyToClipboard(css);
  if (success) {
    showToast('CSS custom properties copied to clipboard', 'success');
  } else {
    showToast('Failed to copy CSS', 'error');
  }
}
