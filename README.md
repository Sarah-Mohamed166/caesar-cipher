<div align="center">

<img src="images/caesar_cipher_logo.svg" alt="Caesar Cipher Logo" width="200"/>

<br/>

# Caesar Cipher

### Basic Encryption & Decryption Engine

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Status](https://img.shields.io/badge/Status-Completed-brightgreen?style=flat)
![Domain](https://img.shields.io/badge/Domain-Cybersecurity-blue?style=flat)
![Batch](https://img.shields.io/badge/Batch-2026-orange?style=flat)
![DecodeLabs](https://img.shields.io/badge/Powered%20by-DecodeLabs-7c3aed?style=flat)

---

**Designed & Built by [Sarah Mohamed](https://github.com/Sarah-Mohamed166)**

*Project 2 of the DecodeLabs Cybersecurity Industrial Training Program — Batch 2026*

</div>

---

## About the Author

| | |
|---|---|
| **Developer** | Sarah Mohamed |
| **GitHub** | [@Sarah-Mohamed166](https://github.com/Sarah-Mohamed166) |
| **Program** | DecodeLabs Cybersecurity Internship |
| **Batch** | 2026 |
| **Project** | #2 — Basic Encryption & Decryption |

> This project was independently designed, coded, and documented by **Sarah Mohamed** as part of the DecodeLabs Cybersecurity Industrial Training Program. Every line of HTML, CSS, and JavaScript — including the cipher logic, the step-by-step breakdown engine, the alphabet mapping visualizer, and the responsive dark UI — was written from scratch.

---

## Overview

This project implements a **Caesar Cipher** — one of the oldest and most foundational encryption techniques in cryptography. It demonstrates the core principle of **data confidentiality**: transforming readable plaintext into unreadable ciphertext using a mathematical shift key.

The tool features a fully interactive dark-themed UI with real-time encryption, decryption, an alphabet mapping visualizer, and a step-by-step ASCII breakdown of the cipher logic — all built with zero frameworks or dependencies.

---

## Problem Statement

Data in transit cannot be protected by walls alone — it must be mathematically transformed. Static defenses fail when data moves across networks. The solution is **dynamic protection**: rendering data unreadable to unauthorized eyes through encryption.

The Caesar Cipher teaches the most fundamental form of this protection — mono-alphabetic substitution — which forms the conceptual foundation of modern algorithms like AES.

---

## The Math

### Encryption Formula
```
E(x) = (x + n) % 26
```

### Decryption Formula
```
D(x) = (x - n + 26) % 26
```

| Variable | Meaning |
|----------|---------|
| `x` | Character's 0-based position in the alphabet |
| `n` | Shift key (1–25) |
| `% 26` | Modular arithmetic — wraps around the alphabet |

### Step-by-step example — encrypting `'A'` with shift `3`

| Step | Operation | Value |
|------|-----------|-------|
| Input | Character | `'A'` |
| `ord()` | ASCII value | `65` |
| Subtract base | `65 − 65` | `0` |
| Add key | `0 + 3` | `3` |
| Modulo | `3 % 26` | `3` |
| Add base | `3 + 65` | `68` |
| `chr()` | Output character | `'D'` |

> *"We don't shift letters — we shift integers."*

---

## Features

- **Encrypt & Decrypt modes** — toggle between them instantly
- **Adjustable shift key** — drag slider from 1 to 25 (shift 13 = ROT13)
- **Live real-time output** — ciphertext updates as you type
- **Alphabet mapping wheel** — full A–Z plain → cipher visualization with input highlights
- **Step-by-step ASCII breakdown** — exact math for every character
- **Stats panel** — total characters, shifted letters, preserved spaces/punctuation
- **Copy to clipboard** — one-click output copy
- **Fully responsive** — works on mobile and desktop

---

## Project Structure

```
caesar-cipher/
│
├── index.html              # Main HTML — structure & layout
├── README.md               # Project documentation
│
├── images/
│   └── logo.svg            # Custom cipher logo
│
├── css/
│   └── style.css           # Dark theme, animations, responsive layout
│
└── js/
    ├── cipher.js           # Core logic — encrypt(), decrypt(), getSteps(), getStats()
    └── ui.js               # DOM controller — rendering, events, state management
```

---

## IPO Model — The Architecture of Cryptographic Systems

```
┌─────────────┐     ┌──────────────────────┐     ┌─────────────────┐
│             │     │                      │     │                 │
│  Plaintext  │────▶│   Algorithm + Key    │────▶│   Ciphertext    │
│  (Raw Data) │     │   E(x) = (x+n) % 26  │     │   (Secured)     │
│             │     │                      │     │                 │
└─────────────┘     └──────────────────────┘     └─────────────────┘
```

---

## Key Concepts Demonstrated

| Concept | Implementation |
|---------|---------------|
| Caesar Cipher | Mono-alphabetic substitution cipher |
| ASCII encoding | `charCodeAt()` and `String.fromCharCode()` |
| Modular arithmetic | `% 26` for alphabet wrap-around |
| Symmetric encryption | Same key encrypts and decrypts |
| Edge case handling | Spaces, numbers, punctuation preserved unchanged |
| Separation of concerns | Logic (`cipher.js`) decoupled from UI (`ui.js`) |

---

## Security Note — Why Caesar Cipher Is Not Enough

The Caesar Cipher is a **historical cipher used here for educational purposes only**. It has two critical vulnerabilities:

| Vulnerability | Explanation |
|---------------|-------------|
| **Tiny key space** | Only 25 possible keys — trivially brute-forced in seconds |
| **Pattern preservation** | Letter frequency distributions are preserved, making frequency analysis attacks trivial |

Modern encryption (AES-256, RSA) solves both problems through confusion, diffusion, and massive key spaces. This project demonstrates the foundational IPO logic that all cryptographic systems build upon.

---

## How to Run

No installation needed. Just open the file in your browser:

```bash
# Clone the repository
git clone https://github.com/Sarah-Mohamed166/caesar-cipher.git

# Open in browser
cd caesar-cipher
open index.html        # macOS
start index.html       # Windows
xdg-open index.html    # Linux
```

---

## Built With

| Technology | Purpose |
|------------|---------|
| HTML5 | Structure & semantic layout |
| CSS3 | Dark theme, CSS Grid, custom properties, animations |
| Vanilla JavaScript (ES6+) | Cipher logic & DOM interaction |
| [Syne](https://fonts.google.com/specimen/Syne) | Display typography |
| [Space Mono](https://fonts.google.com/specimen/Space+Mono) | Monospace / code typography |

---

## Skills Gained

- Encryption concepts & cryptographic thinking
- ASCII encoding and character-level data manipulation
- Modular arithmetic in programming
- Logic building and edge case handling
- Separation of concerns in JavaScript architecture
- Responsive UI design

---

<div align="center">

*Built with 🔐 by **[Sarah Mohamed](https://github.com/Sarah-Mohamed166)***

*"Master the logic of the shift, and you master the foundation of the shield."*

---

**DecodeLabs Cybersecurity Internship — Batch 2026**

📞 +91 89330 06408 &nbsp;|&nbsp; ✉️ decodelabs.tech@gmail.com &nbsp;|&nbsp; 🌐 [www.decodelabs.tech](https://www.decodelabs.tech)

</div>
