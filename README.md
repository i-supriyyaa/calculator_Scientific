# Scientific Calculator

A responsive, browser-based **Scientific Calculator** built with plain HTML, CSS and JavaScript. It provides advanced math functions, a unit converter, calculation history, constants table, DEG/RAD toggle, and optional voice input — all working offline inside a modern web browser.

---

## ✅ Highlights / Features

* Basic arithmetic: `+`, `-`, `×`, `÷`, `.`
* Scientific functions: `sin`, `cos`, `tan`, `sinh`, `cosh`, `tanh`, `ln`, `log`, `√`, `x²`, `x³`
* Constants quick-reference popup (proton mass, Planck's constant, Avogadro number, speed of light, etc.)
* Unit converter (length, mass, volume, velocity, pressure, energy, power, temperature)
* Calculation history with persistent storage (uses `localStorage`)
* DEG/RAD toggle for trigonometry
* Factorial, nCr (combination) and nPr (permutation)
* Keyboard support and shortcuts for fast input
* Theme toggle (light / dark)
* Voice input (speech-to-text) on supporting browsers
* Responsive layout for small screens / mobile

---

## 🛠 Languages & Technologies

* **HTML5** (`calc.html`) — markup and UI structure
* **CSS3** (`calc.css`) — styling, layout, responsive rules
* **JavaScript (ES6)** (`calc.js`) — functionality, parsing and evaluation, unit conversion, history
* **Font Awesome** (CDN) — icons used in the UI

---

## ⌨️ Keyboard Shortcuts (supported)

* Numbers & `.` — typed directly
* `+`, `-`, `*` → `+`, `-`, `×`
* `/` → `÷`
* `Enter` → evaluate (`=`)
* `Backspace` / `Delete` → delete last character
* `Shift+Backspace` or `Shift+Delete` → all clear (`AC`)
* `|` → insert modulus brackets for absolute value
* Parentheses `(` and `)` work as expected

---

## 🔁 Unit Converter

Open via the **Unit Converter** button. Supports length, mass, volume, velocity, pressure, energy, power and temperature conversions.

---

## 🎙 Voice Input

Voice input is available through `webkitSpeechRecognition` where supported. The app maps common spoken words ("sine", "pi", "plus", etc.) to calculator tokens.

---

## ⚠️ Caution

* Speech recognition depends on browser support (Chrome/Edge on desktop/mobile typically).

---

## 🤝 Contributing

Suggestions, bug reports and improvements are welcome.

## 🎥 Demo Video
[Watch the Demo](https://github.com/user-attachments/assets/43a934b5-3618-4c88-bc47-24a832ca2b19)