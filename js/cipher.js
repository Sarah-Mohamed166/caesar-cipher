// ============================================================
//  DecodeLabs — Project 2: Caesar Cipher
//  cipher.js — Core encryption / decryption logic
//
//  Encryption : E(x) = (x + n) % 26
//  Decryption : D(x) = (x - n + 26) % 26
//
//  x = character position in alphabet (0-based)
//  n = shift key (1–25)
// ============================================================

/**
 * Shift a single character by n positions.
 * Preserves case. Non-alphabetic characters are returned unchanged.
 *
 * @param {string}  char    - Single character to shift
 * @param {number}  n       - Shift amount (1–25)
 * @param {boolean} encrypt - true = encrypt, false = decrypt
 * @returns {string} Shifted character
 */
function shiftChar(char, n, encrypt) {
  const isUpper = char >= 'A' && char <= 'Z';
  const isLower = char >= 'a' && char <= 'z';

  if (!isUpper && !isLower) return char; // preserve non-letters

  const base = isUpper ? 65 : 97;       // ASCII base: 'A' or 'a'
  const x    = char.charCodeAt(0) - base; // 0-based alphabet position

  const shifted = encrypt
    ? (x + n) % 26              // encryption: shift forward
    : ((x - n + 26) % 26);     // decryption: shift backward (+ 26 prevents negatives)

  return String.fromCharCode(shifted + base);
}

/**
 * Encrypt a plaintext string using Caesar Cipher.
 *
 * @param {string} text  - Plaintext to encrypt
 * @param {number} n     - Shift key (1–25)
 * @returns {string} Ciphertext
 */
function encrypt(text, n) {
  return text.split('').map(c => shiftChar(c, n, true)).join('');
}

/**
 * Decrypt a ciphertext string using Caesar Cipher.
 *
 * @param {string} text  - Ciphertext to decrypt
 * @param {number} n     - Shift key (1–25)
 * @returns {string} Plaintext
 */
function decrypt(text, n) {
  return text.split('').map(c => shiftChar(c, n, false)).join('');
}

/**
 * Build the full step-by-step breakdown for a single character.
 * Returns an array of step objects for the UI to render.
 *
 * @param {string}  char        - Single alphabetic character
 * @param {number}  n           - Shift key
 * @param {boolean} encryptMode - true = encrypt, false = decrypt
 * @returns {Array<{val: string, lbl: string, type: string}>}
 */
function getSteps(char, n, encryptMode) {
  const isUpper    = char >= 'A' && char <= 'Z';
  const base       = isUpper ? 65 : 97;
  const asciiVal   = char.charCodeAt(0);
  const x          = asciiVal - base;
  const rawShifted = encryptMode ? x + n : x - n;
  const modVal     = encryptMode ? (x + n) % 26 : ((x - n + 26) % 26);
  const finalAscii = modVal + base;
  const outChar    = String.fromCharCode(finalAscii);

  return [
    { val: `'${char}'`,    lbl: 'input',        type: 'box' },
    { val: 'ord()',        lbl: `→ ${asciiVal}`, type: 'op'  },
    { val: `${asciiVal}`,  lbl: 'ASCII value',   type: 'box' },
    { val: `− ${base}`,    lbl: 'subtract base', type: 'op'  },
    { val: `${x}`,         lbl: 'position',      type: 'box' },
    { val: encryptMode ? `+ ${n}` : `− ${n}`, lbl: 'apply key', type: 'op' },
    { val: `${rawShifted < 0 ? rawShifted + 26 : rawShifted}`, lbl: encryptMode ? `${x}+${n}` : `${x}−${n}`, type: 'box' },
    { val: '% 26',         lbl: 'modulo',        type: 'op'  },
    { val: `${modVal}`,    lbl: 'wrapped pos',   type: 'box' },
    { val: `+ ${base}`,    lbl: 'add base',      type: 'op'  },
    { val: `${finalAscii}`,lbl: 'ASCII result',  type: 'box' },
    { val: 'chr()',        lbl: `→ '${outChar}'`,type: 'op'  },
    { val: `'${outChar}'`, lbl: 'output',        type: 'result' },
  ];
}

/**
 * Count letters and non-letters in a string.
 *
 * @param {string} text
 * @returns {{ total: number, letters: number, skipped: number }}
 */
function getStats(text) {
  const letters = [...text].filter(c => (c >= 'A' && c <= 'Z') || (c >= 'a' && c <= 'z')).length;
  return {
    total:   text.length,
    letters,
    skipped: text.length - letters,
  };
}
