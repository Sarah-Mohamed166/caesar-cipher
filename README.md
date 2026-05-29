# 🔐 Caesar Cipher — DecodeLabs Project 2

> **Cybersecurity Internship | Batch 2026**  
> Basic Encryption & Decryption — Confidentiality Logic

A clean, interactive Caesar Cipher tool built with vanilla HTML, CSS, and JavaScript. No frameworks, no dependencies — just pure cryptographic logic and a polished dark UI.

---

## 🚀 Live Demo

Open `index.html` directly in your browser — no server or build step needed.

---

## 📸 Features

- **Encrypt & Decrypt modes** — toggle between them instantly
- **Adjustable shift key** — drag the slider from 1 to 25 (shift 13 = ROT13)
- **Live output** — ciphertext updates as you type
- **Alphabet mapping wheel** — shows the full plain → cipher letter mapping with your input letters highlighted
- **Step-by-step ASCII breakdown** — shows the exact math (`ord()` → subtract base → shift → `% 26` → `chr()`) for the first character
- **Stats row** — total characters, shifted letters, preserved spaces/punctuation
- **Copy to clipboard** — one-click copy of the output
- **Fully responsive** — works on mobile and desktop

---

## 🧮 The Math

### Encryption
```
E(x) = (x + n) % 26
```

### Decryption
```
D(x) = (x - n + 26) % 26
```

Where:
- `x` = character's 0-based position in the alphabet
- `n` = shift key (1–25)
- `% 26` = modular arithmetic to wrap around the alphabet

### Step-by-step example (letter `A`, shift `3`)

| Step | Operation | Result |
|------|-----------|--------|
| Input | `'A'` | — |
| `ord()` | ASCII value | `65` |
| Subtract base | `65 − 65` | `0` |
| Add key | `0 + 3` | `3` |
| Modulo | `3 % 26` | `3` |
| Add base | `3 + 65` | `68` |
| `chr()` | Character | `'D'` |

---

## 📁 Project Structure

```
caesar-cipher/
│
├── index.html        # Main HTML — structure & layout
├── README.md         # This file
│
├── css/
│   └── style.css     # All styles — dark theme, animations, responsive
│
└── js/
    ├── cipher.js     # Core logic — encrypt(), decrypt(), getSteps(), getStats()
    └── ui.js         # DOM controller — rendering, events, state
```

---

## 🔑 Key Concepts Demonstrated

| Concept | Implementation |
|---------|---------------|
| Caesar Cipher | Mono-alphabetic substitution cipher |
| ASCII values | `charCodeAt()` and `String.fromCharCode()` |
| Modular arithmetic | `% 26` for alphabet wrap-around |
| Symmetric encryption | Same key encrypts and decrypts |
| Edge case handling | Spaces, numbers, punctuation preserved unchanged |
| Separation of concerns | Logic (`cipher.js`) separate from UI (`ui.js`) |

---

## ⚠️ Security Note

The Caesar Cipher is a **historical cipher** used here for educational purposes only. It has two major vulnerabilities:

1. **Tiny key space** — only 25 possible keys, trivially brute-forced
2. **Frequency analysis** — letter frequency patterns are preserved, making it crackable without the key

Modern encryption (AES-256, RSA) solves both problems. This project demonstrates the foundational IPO model that underpins all cryptographic systems:

```
Plaintext → [ Algorithm + Key ] → Ciphertext
```

---

## 🛠️ Built With

- HTML5
- CSS3 (custom properties, CSS Grid, animations)
- Vanilla JavaScript (ES6+)
- [Syne](https://fonts.google.com/specimen/Syne) & [Space Mono](https://fonts.google.com/specimen/Space+Mono) — Google Fonts

---

## 👨‍💻 Author

**DecodeLabs Cybersecurity Internship — Batch 2026**  
📧 decodelabs.tech@gmail.com  
🌐 [www.decodelabs.tech](https://www.decodelabs.tech)

---

*"Master the logic of the shift, and you master the foundation of the shield."*
