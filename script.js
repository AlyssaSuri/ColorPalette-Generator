// ============================================================
//  Color Palette Generator — script.js
//  Author: Alyssa Suri | alyssasuri2007@gmail.com
// ============================================================

/* ----------------------------------------------------------------
   STATE
---------------------------------------------------------------- */
let palette   = [];       // Array of { hex, locked }
let colorCount = 5;
let savedPalettes = JSON.parse(localStorage.getItem('savedPalettes') || '[]');

/* ----------------------------------------------------------------
   UTILITY — COLOR MATH
---------------------------------------------------------------- */

/** Generate a random HEX color */
function randomHex() {
  return '#' + Math.floor(Math.random() * 0xffffff)
    .toString(16)
    .padStart(6, '0')
    .toUpperCase();
}

/**
 * Relative luminance of a HEX color.
 * Returns 0 (dark) … 1 (light).
 */
function getLuminance(hex) {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;

  const linearise = c =>
    c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);

  return 0.2126 * linearise(r) + 0.7152 * linearise(g) + 0.0722 * linearise(b);
}

/**
 * Returns '#FFFFFF' or '#000000' for best contrast on the given bg.
 */
function getContrastColor(hex) {
  return getLuminance(hex) > 0.35 ? '#000000' : '#FFFFFF';
}

/** Lighten or darken a hex by `amount` (−255 … +255) */
function adjustBrightness(hex, amount) {
  let r = parseInt(hex.slice(1, 3), 16) + amount;
  let g = parseInt(hex.slice(3, 5), 16) + amount;
  let b = parseInt(hex.slice(5, 7), 16) + amount;
  r = Math.max(0, Math.min(255, r));
  g = Math.max(0, Math.min(255, g));
  b = Math.max(0, Math.min(255, b));
  return '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase();
}

/* ----------------------------------------------------------------
   CLIPBOARD
---------------------------------------------------------------- */
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for older browsers
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity  = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    return true;
  }
}

/* ----------------------------------------------------------------
   TOAST NOTIFICATIONS
---------------------------------------------------------------- */
const toastContainer = document.getElementById('toast-container');

/**
 * Show an animated toast message.
 * @param {string} message
 * @param {'copied'|'generated'|'locked'|'unlocked'|'saved'|'exported'} type
 * @param {string} icon  — emoji icon
 */
function showToast(message, type = 'generated', icon = '✨') {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<span class="toast-icon">${icon}</span><span>${message}</span>`;
  toastContainer.appendChild(toast);

  // Trigger enter animation
  requestAnimationFrame(() => {
    requestAnimationFrame(() => toast.classList.add('show'));
  });

  // Auto-dismiss
  setTimeout(() => {
    toast.classList.add('hide');
    toast.addEventListener('transitionend', () => toast.remove(), { once: true });
  }, 2200);
}

/* ----------------------------------------------------------------
   PALETTE GENERATION
---------------------------------------------------------------- */

/** Build a fresh palette respecting existing locks */
function generatePalette() {
  if (palette.length === 0) {
    // First load — create entirely fresh
    palette = Array.from({ length: colorCount }, () => ({
      hex: randomHex(),
      locked: false,
    }));
  } else {
    // Resize if count changed
    if (palette.length < colorCount) {
      while (palette.length < colorCount)
        palette.push({ hex: randomHex(), locked: false });
    } else if (palette.length > colorCount) {
      palette = palette.slice(0, colorCount);
    }

    // Replace only unlocked
    palette = palette.map(c => ({
      hex:    c.locked ? c.hex : randomHex(),
      locked: c.locked,
    }));
  }

  renderPalette();
  renderHexStrip();
}

/* ----------------------------------------------------------------
   RENDER — PALETTE CARDS
---------------------------------------------------------------- */
function renderPalette() {
  const grid = document.getElementById('palette-grid');
  grid.innerHTML = '';

  palette.forEach((color, index) => {
    const fg = getContrastColor(color.hex);
    const card = document.createElement('div');
    card.className = `color-card${color.locked ? ' is-locked' : ''}`;
    card.id        = `card-${index}`;
    card.setAttribute('role', 'region');
    card.setAttribute('aria-label', `Color ${index + 1}: ${color.hex}${color.locked ? ' (locked)' : ''}`);
    card.style.backgroundColor = color.hex;

    card.innerHTML = `
      <div class="card-overlay">
        <div class="card-top-controls">
          <button
            class="card-btn btn-lock"
            id="lock-btn-${index}"
            aria-label="${color.locked ? 'Unlock' : 'Lock'} color ${color.hex}"
            title="${color.locked ? 'Unlock' : 'Lock'} color"
            data-index="${index}"
          >${color.locked ? '🔒' : '🔓'}</button>
        </div>

        <div class="card-bottom-controls">
          <span
            class="card-hex"
            id="hex-label-${index}"
            style="color:${fg};"
            title="Click to copy"
            role="button"
            tabindex="0"
            aria-label="HEX code ${color.hex}, click to copy"
            data-index="${index}"
          >${color.hex}</span>

          <button
            class="card-btn"
            id="copy-btn-${index}"
            aria-label="Copy ${color.hex}"
            data-index="${index}"
            data-action="copy"
            style="color:${fg}; border-color:${fg}40;"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
            Copy
          </button>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });

  // Attach event listeners after rendering
  attachCardListeners();
}

/* ----------------------------------------------------------------
   RENDER — HEX STRIP
---------------------------------------------------------------- */
function renderHexStrip() {
  const strip = document.getElementById('hex-strip');
  strip.innerHTML = '';

  palette.forEach((color, index) => {
    const item = document.createElement('div');
    item.className = 'hex-strip-item';
    item.id        = `strip-${index}`;
    item.setAttribute('role', 'button');
    item.setAttribute('tabindex', '0');
    item.setAttribute('aria-label', `Copy color ${color.hex}`);
    item.title = `Click to copy ${color.hex}`;
    item.innerHTML = `
      <span class="hex-strip-dot" style="background:${color.hex};"></span>
      <span class="hex-strip-text">${color.hex}</span>
    `;

    item.addEventListener('click', () => handleCopy(index, item));
    item.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleCopy(index, item);
      }
    });

    strip.appendChild(item);
  });
}

/* ----------------------------------------------------------------
   EVENT HANDLERS
---------------------------------------------------------------- */

/** Attach listeners to all card buttons */
function attachCardListeners() {
  // Lock buttons
  document.querySelectorAll('.btn-lock').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const i = parseInt(btn.dataset.index);
      toggleLock(i);
    });
  });

  // Copy buttons
  document.querySelectorAll('[data-action="copy"]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const i = parseInt(btn.dataset.index);
      handleCopy(i, btn);
    });
  });

  // HEX label click
  document.querySelectorAll('.card-hex').forEach(label => {
    label.addEventListener('click', e => {
      e.stopPropagation();
      const i = parseInt(label.dataset.index);
      handleCopy(i, label);
    });
    label.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const i = parseInt(label.dataset.index);
        handleCopy(i, label);
      }
    });
  });
}

/** Toggle lock on a color card */
function toggleLock(index) {
  palette[index].locked = !palette[index].locked;
  const isNowLocked = palette[index].locked;

  // Update card class and button without full re-render
  const card = document.getElementById(`card-${index}`);
  const btn  = document.getElementById(`lock-btn-${index}`);

  if (isNowLocked) {
    card.classList.add('is-locked');
    btn.textContent = '🔒';
    btn.setAttribute('aria-label', `Unlock color ${palette[index].hex}`);
    btn.title = 'Unlock color';
    showToast(`${palette[index].hex} locked`, 'locked', '🔒');
  } else {
    card.classList.remove('is-locked');
    btn.textContent = '🔓';
    btn.setAttribute('aria-label', `Lock color ${palette[index].hex}`);
    btn.title = 'Lock color';
    showToast(`${palette[index].hex} unlocked`, 'unlocked', '🔓');
  }
}

/** Copy a color's HEX to clipboard */
async function handleCopy(index, triggerEl) {
  const hex = palette[index].hex;
  const success = await copyToClipboard(hex);
  if (success) {
    showToast(`${hex} copied!`, 'copied', '📋');

    // Brief flash on trigger element
    if (triggerEl) {
      triggerEl.style.transition = 'opacity 0.15s';
      triggerEl.style.opacity = '0.5';
      setTimeout(() => { triggerEl.style.opacity = ''; }, 200);
    }
  }
}

/* ----------------------------------------------------------------
   GENERATE BUTTON
---------------------------------------------------------------- */
document.getElementById('btn-generate').addEventListener('click', () => {
  triggerNewPalette();
});

function triggerNewPalette() {
  // Animate unlocked cards
  palette.forEach((c, i) => {
    if (!c.locked) {
      const card = document.getElementById(`card-${i}`);
      if (card) {
        card.classList.add('refreshing');
        card.addEventListener('animationend', () => card.classList.remove('refreshing'), { once: true });
      }
    }
  });

  setTimeout(() => {
    generatePalette();
    showToast('New palette generated!', 'generated', '🎨');
  }, 150);
}

/* ----------------------------------------------------------------
   COLOR COUNT SELECTOR
---------------------------------------------------------------- */
document.getElementById('color-count').addEventListener('change', function () {
  colorCount = parseInt(this.value);
  // Trim locked colors if needed
  palette = palette.slice(0, colorCount);
  generatePalette();
});

/* ----------------------------------------------------------------
   SPACEBAR SHORTCUT
---------------------------------------------------------------- */
document.addEventListener('keydown', e => {
  // Prevent triggering when typing in inputs/selects
  const tag = document.activeElement.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

  if (e.code === 'Space') {
    e.preventDefault();
    triggerNewPalette();
  }
});

/* ----------------------------------------------------------------
   SAVE PALETTE
---------------------------------------------------------------- */
document.getElementById('btn-save').addEventListener('click', () => {
  const entry = {
    id:     Date.now(),
    colors: palette.map(c => c.hex),
    label:  new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };
  savedPalettes.unshift(entry);
  if (savedPalettes.length > 10) savedPalettes = savedPalettes.slice(0, 10);
  localStorage.setItem('savedPalettes', JSON.stringify(savedPalettes));
  renderSavedPalettes();
  showToast('Palette saved!', 'saved', '💾');
});

/** Render saved palettes list */
function renderSavedPalettes() {
  const list = document.getElementById('saved-list');
  list.innerHTML = '';

  if (savedPalettes.length === 0) {
    list.innerHTML = '<p class="saved-empty">No saved palettes yet.</p>';
    return;
  }

  savedPalettes.forEach(entry => {
    const row = document.createElement('div');
    row.className = 'saved-palette-row';
    row.setAttribute('role', 'button');
    row.setAttribute('tabindex', '0');
    row.setAttribute('aria-label', `Load palette from ${entry.label}`);

    const swatches = entry.colors.map(c =>
      `<span class="saved-swatch" style="background:${c};" title="${c}"></span>`
    ).join('');

    row.innerHTML = `
      <div class="saved-swatches">${swatches}</div>
      <span class="saved-label">${entry.label}</span>
      <button class="saved-remove" aria-label="Remove this saved palette" data-id="${entry.id}" title="Remove">✕</button>
    `;

    // Load on click
    row.addEventListener('click', e => {
      if (e.target.classList.contains('saved-remove')) return;
      loadSavedPalette(entry);
    });
    row.addEventListener('keydown', e => {
      if (e.key === 'Enter') loadSavedPalette(entry);
    });

    // Remove button
    row.querySelector('.saved-remove').addEventListener('click', e => {
      e.stopPropagation();
      savedPalettes = savedPalettes.filter(p => p.id !== entry.id);
      localStorage.setItem('savedPalettes', JSON.stringify(savedPalettes));
      renderSavedPalettes();
    });

    list.appendChild(row);
  });
}

/** Load a saved palette into the current view */
function loadSavedPalette(entry) {
  palette = entry.colors.map(hex => ({ hex, locked: false }));
  colorCount = palette.length;
  document.getElementById('color-count').value = colorCount;
  renderPalette();
  renderHexStrip();
  showToast('Palette loaded!', 'generated', '🎨');
}

/* ----------------------------------------------------------------
   EXPORT FUNCTIONS
---------------------------------------------------------------- */

/** Export current palette as a CSS custom properties snippet */
function exportCSS() {
  const lines = [':root {'];
  palette.forEach((c, i) => {
    lines.push(`  --color-${i + 1}: ${c.hex};`);
  });
  lines.push('}');
  downloadText(lines.join('\n'), 'palette.css');
  showToast('CSS variables exported!', 'exported', '📄');
}

/** Export as JSON */
function exportJSON() {
  const data = {
    palette: palette.map((c, i) => ({ name: `color-${i + 1}`, hex: c.hex })),
    generated: new Date().toISOString(),
  };
  downloadText(JSON.stringify(data, null, 2), 'palette.json');
  showToast('JSON exported!', 'exported', '📦');
}

/** Export as plain text list */
function exportText() {
  const text = palette.map((c, i) => `Color ${i + 1}: ${c.hex}`).join('\n');
  downloadText(text, 'palette.txt');
  showToast('Text exported!', 'exported', '📝');
}

/** Export as SVG swatches */
function exportSVG() {
  const W = 100;
  const H = 300;
  const rects = palette.map((c, i) =>
    `<rect x="${i * W}" y="0" width="${W}" height="${H}" fill="${c.hex}"/>`
  ).join('\n  ');
  const labels = palette.map((c, i) =>
    `<text x="${i * W + W / 2}" y="${H - 10}" fill="${getContrastColor(c.hex)}" font-family="monospace" font-size="11" text-anchor="middle">${c.hex}</text>`
  ).join('\n  ');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${palette.length * W}" height="${H}">
  ${rects}
  ${labels}
</svg>`;
  downloadText(svg, 'palette.svg', 'image/svg+xml');
  showToast('SVG exported!', 'exported', '🖼️');
}

/** Helper to trigger a file download */
function downloadText(content, filename, mime = 'text/plain') {
  const blob = new Blob([content], { type: mime });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

// Attach export button listeners
document.getElementById('export-css').addEventListener('click',  exportCSS);
document.getElementById('export-json').addEventListener('click', exportJSON);
document.getElementById('export-txt').addEventListener('click',  exportText);
document.getElementById('export-svg').addEventListener('click',  exportSVG);

/* ----------------------------------------------------------------
   INIT
---------------------------------------------------------------- */
function init() {
  // Initialise count from selector
  colorCount = parseInt(document.getElementById('color-count').value);

  // Generate initial palette
  generatePalette();

  // Render saved palettes
  renderSavedPalettes();
}

// Kick off when DOM is ready
document.addEventListener('DOMContentLoaded', init);
