// ============================================================
//  DecodeLabs — Project 2: Caesar Cipher
//  ui.js — DOM interaction, event handling, rendering
// ============================================================

// ── STATE ──────────────────────────────────────────────────
let mode = 'encrypt'; // 'encrypt' | 'decrypt'

// ── DOM REFERENCES ─────────────────────────────────────────
const inputText      = document.getElementById('inputText');
const outputBox      = document.getElementById('outputBox');
const shiftSlider    = document.getElementById('shiftSlider');
const shiftValEl     = document.getElementById('shiftVal');
const formulaDisplay = document.getElementById('formulaDisplay');
const outputLabel    = document.getElementById('outputLabel');
const outputDot      = document.getElementById('outputDot');
const inputLabel     = document.getElementById('inputLabel');
const alphaGrid      = document.getElementById('alphaGrid');
const stepFlow       = document.getElementById('stepFlow');
const statTotal      = document.getElementById('statTotal');
const statShifted    = document.getElementById('statShifted');
const statSkipped    = document.getElementById('statSkipped');
const statKey        = document.getElementById('statKey');
const copyBtn        = document.getElementById('copyBtn');
const encBtn         = document.getElementById('encBtn');
const decBtn         = document.getElementById('decBtn');

// ── MODE SWITCHING ─────────────────────────────────────────

/**
 * Switch between encrypt and decrypt modes.
 * Updates button states, labels, dot colors, and rerenders.
 *
 * @param {string} newMode - 'encrypt' | 'decrypt'
 */
function setMode(newMode) {
  mode = newMode;

  // update toggle buttons
  encBtn.className = 'mode-btn' + (mode === 'encrypt' ? ' active-enc' : '');
  decBtn.className = 'mode-btn' + (mode === 'decrypt' ? ' active-dec' : '');

  // update panel labels
  if (mode === 'encrypt') {
    inputLabel.textContent    = 'Plaintext input';
    outputLabel.textContent   = 'Ciphertext output';
    outputLabel.style.color   = 'var(--enc-color)';
    outputDot.className       = 'dot dot-enc';
    outputBox.className       = 'output-box enc';
  } else {
    inputLabel.textContent    = 'Ciphertext input';
    outputLabel.textContent   = 'Plaintext output';
    outputLabel.style.color   = 'var(--dec-color)';
    outputDot.className       = 'dot dot-dec';
    outputBox.className       = 'output-box dec';
  }

  update();
}

// ── ALPHABET MAP ───────────────────────────────────────────

/**
 * Render the 26-letter alphabet mapping grid.
 * Highlights letters that appear in the current input.
 *
 * @param {number}  n       - Shift key
 * @param {boolean} enc     - true = encrypt direction
 */
function renderAlphaMap(n, enc) {
  // collect unique uppercase letters from input
  const inputChars = new Set();
  for (const c of inputText.value) {
    const up = c.toUpperCase();
    if (up >= 'A' && up <= 'Z') inputChars.add(up.charCodeAt(0) - 65);
  }

  alphaGrid.innerHTML = '';

  for (let i = 0; i < 26; i++) {
    const plain      = String.fromCharCode(65 + i);
    const shiftedIdx = enc ? (i + n) % 26 : ((i - n + 26) % 26);
    const cipher     = String.fromCharCode(65 + shiftedIdx);
    const isHighlit  = inputChars.has(i);

    const cell = document.createElement('div');
    cell.className = 'alpha-cell' + (isHighlit ? ' hl' : '');
    cell.innerHTML = `
      <span class="plain">${plain}</span>
      <span class="arrow">↓</span>
      <span class="cipher">${cipher}</span>
    `;
    alphaGrid.appendChild(cell);
  }
}

// ── STEP-BY-STEP ───────────────────────────────────────────

/**
 * Render the step-by-step ASCII breakdown for the first
 * alphabetic character found in the input text.
 *
 * @param {string}  text        - Current input value
 * @param {number}  n           - Shift key
 * @param {boolean} encryptMode - true = encrypt
 */
function renderSteps(text, n, encryptMode) {
  const firstLetter = [...text].find(
    c => (c >= 'A' && c <= 'Z') || (c >= 'a' && c <= 'z')
  );

  if (!firstLetter) {
    stepFlow.innerHTML = '<span class="no-letter">Enter a letter to see the step-by-step calculation</span>';
    return;
  }

  const steps = getSteps(firstLetter, n, encryptMode);

  stepFlow.innerHTML = steps.map((step) => {
    if (step.type === 'op') {
      return `
        <div class="step-op">
          <span class="s-val">${step.val}</span>
          <span class="s-lbl">${step.lbl}</span>
        </div>
        <span class="step-arr">→</span>
      `;
    }
    return `
      <div class="step-box ${step.type === 'result' ? 'result' : ''}">
        <span class="s-val">${step.val}</span>
        <span class="s-lbl">${step.lbl}</span>
      </div>
      ${step.type !== 'result' ? '<span class="step-arr">→</span>' : ''}
    `;
  }).join('');
}

// ── COPY OUTPUT ────────────────────────────────────────────

/**
 * Copy the current output text to the clipboard.
 * Shows a brief confirmation state on the button.
 */
function copyOutput() {
  const text = outputBox.textContent.trim();
  if (!text) return;

  navigator.clipboard.writeText(text).then(() => {
    copyBtn.textContent      = '✓ Copied!';
    copyBtn.style.color      = 'var(--accent3)';
    copyBtn.style.borderColor = 'rgba(16, 185, 129, 0.3)';

    setTimeout(() => {
      copyBtn.textContent      = '⊕ Copy output';
      copyBtn.style.color      = '';
      copyBtn.style.borderColor = '';
    }, 1500);
  }).catch(() => {
    // fallback for browsers that block clipboard API
    copyBtn.textContent = 'Use Ctrl+C';
    setTimeout(() => { copyBtn.textContent = '⊕ Copy output'; }, 1500);
  });
}

// ── MAIN UPDATE ────────────────────────────────────────────

/**
 * Master update function — called on every input change.
 * Reads current state, runs cipher, and updates all UI sections.
 */
function update() {
  const n      = parseInt(shiftSlider.value, 10);
  const text   = inputText.value;
  const isEnc  = mode === 'encrypt';

  // run cipher
  const result = isEnc ? encrypt(text, n) : decrypt(text, n);

  // update shift display
  shiftValEl.textContent = n;
  statKey.textContent    = n;

  // update formula
  formulaDisplay.innerHTML = isEnc
    ? `E(x) = (x + <span>${n}</span>) % 26`
    : `D(x) = (x &minus; <span>${n}</span> + 26) % 26`;

  // update output
  outputBox.innerHTML = result
    ? result
    : '<span class="empty">Output will appear here...</span>';

  // update stats
  const stats = getStats(text);
  statTotal.textContent   = stats.total;
  statShifted.textContent = stats.letters;
  statSkipped.textContent = stats.skipped;

  // re-render sub-components
  renderAlphaMap(n, isEnc);
  renderSteps(text, n, isEnc);
}

// ── EVENT LISTENERS ────────────────────────────────────────
shiftSlider.addEventListener('input', update);
inputText.addEventListener('input', update);
copyBtn.addEventListener('click', copyOutput);
encBtn.addEventListener('click', () => setMode('encrypt'));
decBtn.addEventListener('click', () => setMode('decrypt'));

// ── INIT ───────────────────────────────────────────────────
update();
