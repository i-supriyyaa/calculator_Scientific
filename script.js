// constants button popup
const popup = document.querySelector('.const-table');
const overlay = document.getElementById('overlay');
function openPopup() {
    popup.classList.add('animate');
    popup.classList.add('show-popup');
    overlay.classList.add('show');
}
function closePopup() {
    popup.classList.remove('show-popup');
    popup.classList.remove('animate');
    overlay.classList.remove('show');
}


const display = document.getElementById('display');

// toggle button
const toggle_btn = document.querySelector('#checkbox');
console.log(toggle_btn);

toggle_btn.addEventListener('change', () => {
    if(toggle_btn.checked){
        document.querySelector('.toggle-ball').innerText = '🌙';
        document.body.classList.add('dark-mode');
    } else {
        document.querySelector('.toggle-ball').innerText = '☀️';
        document.body.classList.remove('dark-mode');
    }
})

// pressing buttons on calculator
function addKey(char) {
    if (shouldClearOnNextInput) {
        display.value = '';
        shouldClearOnNextInput = false;
    }
    let start = display.selectionStart;
    let end = display.selectionEnd;
    let value = display.value;
    display.value = value.substring(0, start) + char + value.substring(end);
    display.selectionStart = display.selectionEnd = start + char.length;
    display.focus();
}


function allClear() {
    display.value = '';
}

function del() {
    let start = display.selectionStart;
    let end = display.selectionEnd;
    if (start === end && start > 0) {
        display.value =
            display.value.substring(0, start - 1) + display.value.substring(end);
        display.selectionStart = display.selectionEnd = start - 1;
    } else {
        display.value = display.value.substring(0, start) + display.value.substring(end);
        display.selectionStart = display.selectionEnd = start;
    }
    display.focus();
}

function insertModulus() {
    if (shouldClearOnNextInput) {
        display.value = '';
        shouldClearOnNextInput = false;
    }
    let start = display.selectionStart;
    let end = display.selectionEnd;
    display.value = display.value.substring(0, start) + "||" + display.value.substring(end);
    display.selectionStart = display.selectionEnd = start + 1; // cursor after x
    display.focus();
}


// DEG / RAD toggle
let isDegMode = true;
const degBtn = document.getElementById('deg-btn');
degBtn.addEventListener('click', () => {
  isDegMode = !isDegMode;
  degBtn.innerText = isDegMode ? 'DEG' : 'RAD';
});

// keyboard's key press
document.addEventListener('keydown', function(event) {
    if (document.activeElement.id === "unit-input") {
        return;
    }
    if (event.key === "(") {
        event.preventDefault();
        addKey('(');
    }
    if (event.key === ")") {
        event.preventDefault();
        addKey(')');
    }
    if (event.key === "e") {
        event.preventDefault();
        addKey('e');
    }
    if (event.key === "^") {
        event.preventDefault();
        addKey('^');
    }
    if (event.key === "Backspace" || event.key === "Delete") {
        event.preventDefault();
        del();
    }
    if ((event.shiftKey && event.key === "Backspace") || (event.shiftKey && event.key === "Delete")) {
        event.preventDefault();
        allClear();
    }
    if (event.key === "/") {
        event.preventDefault();
        addKey('÷');
    }
    if (event.key === "*") {
        event.preventDefault();
        addKey('×');
    }
    if (event.key === "-") {
        event.preventDefault();
        addKey('-');
    }
    if (event.key === "7") {
        event.preventDefault();
        addKey('7');
    }
    if (event.key === "8") {
        event.preventDefault();
        addKey('8');
    }
    if (event.key === "9") {
        event.preventDefault();
        addKey('9');
    }
    if (event.key === "+") {
        event.preventDefault();
        addKey('+');
    }
    if (event.key === "4") {
        event.preventDefault();
        addKey('4');
    }
    if (event.key === "5") {
        event.preventDefault();
        addKey('5');
    }
    if (event.key === "6") {
        event.preventDefault();
        addKey('6');
    }
    if (event.key === "0") {
        event.preventDefault();
        addKey('0');
    }
    if (event.key === ".") {
        event.preventDefault();
        addKey('.');
    }
    if (event.key === "1") {
        event.preventDefault();
        addKey('1');
    }
    if (event.key === "2") {
        event.preventDefault();
        addKey('2');
    }
    if (event.key === "3") {
        event.preventDefault();
        addKey('3');
    }
    if (event.key === "|") {
        event.preventDefault();
        insertModulus();
    }
    if (event.key === "Enter") {
        event.preventDefault();
        calculate();
    }
});


const historyPopup = document.querySelector('.history-popup');
const clearHistoryPopup = document.querySelector('.clear-history-popup');
const historyList = document.getElementById('history-list');
let historyData = [];

// Open / Close Popups
document.getElementById('view-history-btn').addEventListener('click', () => {
    showHistory();
});
document.getElementById('clear-history-btn').addEventListener('click', () => {
    clearHistoryPopup.classList.add('show-popup');
    overlay.classList.add('show');
});

function showHistory() {
    historyList.innerHTML = historyData.length ? historyData.map(h => `<li>${h}</li>`).join('') : "<li>No history yet</li>";
    historyPopup.classList.add('show-popup');
    overlay.classList.add('show');
}

function closeHistory() {
    historyPopup.classList.remove('show-popup');
    overlay.classList.remove('show');
}

function closeClearHistory() {
    clearHistoryPopup.classList.remove('show-popup');
    overlay.classList.remove('show');
}

function confirmClearHistory() {
  historyData = [];
  localStorage.removeItem("calcHistory");
  historyList.innerHTML = "<li>No history yet</li>";
  closeClearHistory();
}

// Save History automatically when calculation is done
function calculate() {
    let expr = display.value;
    try {
        const result = eval(expr);
        historyData.push(`${display.value} = ${result}`);
        display.value = result;
        shouldClearOnNextInput = true;
    } catch (err) {
        display.value = 'Error';
        shouldClearOnNextInput = true;
    }
}

//  Voice Input 
const micBtn = document.querySelector('.fa-microphone').parentElement;
if ('webkitSpeechRecognition' in window) {
    const recognition = new webkitSpeechRecognition();
    recognition.lang = 'en-US';
    recognition.continuous = false;
    recognition.interimResults = false;

    micBtn.addEventListener('click', () => {
        recognition.start();
    });

    recognition.onresult = function (event) {
        let speech = event.results[0][0].transcript;
        speech = speech.trim().replace(/[.,;:]$/, '');
        speech = speech.replace(/sine/gi, 'sin(')
               .replace(/cosine/gi, 'cos(')
               .replace(/tangent/gi, 'tan(')
               .replace(/plus/gi, '+')
               .replace(/minus/gi, '-')
               .replace(/times/gi, '×')
               .replace(/divide|divided by/gi, '÷')
               .replace(/pi/gi, 'π');
        display.value += speech;
    };
} else {
    micBtn.addEventListener('click', () => {
        alert("Speech recognition not supported in this browser.");
    });
}

let shouldClearOnNextInput = false;

function addKey(char) {
    if (shouldClearOnNextInput) {
        display.value = '';
        shouldClearOnNextInput = false;
    }
    let start = display.selectionStart;
    let end = display.selectionEnd;
    let value = display.value;
    display.value = value.substring(0, start) + char + value.substring(end);
    display.selectionStart = display.selectionEnd = start + char.length;
    display.focus();
}

// Unit Converter Popup
const unitPopup = document.getElementById("unit-popup");
const unitBtn = document.getElementById("unit-convert");
const unitClose = document.getElementById("unit-cross-btn");

unitBtn.addEventListener("click", () => {
  unitPopup.classList.add("show-popup");
  overlay.classList.add("show");
});

unitClose.addEventListener("click", () => {
  unitPopup.classList.remove("show-popup");
  overlay.classList.remove("show");
});

overlay.addEventListener("click", () => {
  unitPopup.classList.remove("show-popup");
});

const unitTypes = {
  length: {
    units: { m: 1, km: 1000, cm: 0.01, mm: 0.001, mile: 1609.34, yard: 0.9144, foot: 0.3048, inch: 0.0254 }
  },
  mass: {
    units: { kg: 1, g: 0.001, mg: 0.000001, lb: 0.453592, oz: 0.0283495 }
  },
  volume: {
    units: { L: 1, mL: 0.001, "m³": 1000, "cm³": 0.001, gallon: 3.78541 }
  },
  velocity: {
    units: { "m/s": 1, "km/h": 0.277778, "mph": 0.44704 }
  },
  pressure: {
    units: { Pa: 1, kPa: 1000, bar: 100000, atm: 101325, psi: 6894.76 }
  },
  energy: {
    units: { J: 1, kJ: 1000, cal: 4.184, kcal: 4184, Wh: 3600 }
  },
  power: {
    units: { W: 1, kW: 1000, MW: 1e6, hp: 745.7 }
  },
  temperature: {
    units: { "°C": "C", "°F": "F", K: "K" }
  }
};

const typeSelect = document.getElementById("conversion-type");
const fromSelect = document.getElementById("from-unit");
const toSelect = document.getElementById("to-unit");
const inputVal = document.getElementById("unit-input");
const outputVal = document.getElementById("unit-output");

function populateUnits(type) {
  fromSelect.innerHTML = "";
  toSelect.innerHTML = "";
  for (let unit in unitTypes[type].units) {
    fromSelect.add(new Option(unit, unit));
    toSelect.add(new Option(unit, unit));
  }
}
populateUnits("length"); // default

typeSelect.addEventListener("change", () => {
  populateUnits(typeSelect.value);
  outputVal.value = "";
  inputVal.value = "";
});

function convertUnits() {
  let type = typeSelect.value;
  let from = fromSelect.value;
  let to = toSelect.value;
  let val = parseFloat(inputVal.value);

  if (isNaN(val)) {
    outputVal.value = "";
    return;
  }

  if (type === "temperature") {
    if (from === "°C" && to === "°F") outputVal.value = (val * 9/5 + 32).toFixed(4);
    else if (from === "°F" && to === "°C") outputVal.value = ((val - 32) * 5/9).toFixed(4);
    else if (from === "°C" && to === "K") outputVal.value = (val + 273.15).toFixed(4);
    else if (from === "K" && to === "°C") outputVal.value = (val - 273.15).toFixed(4);
    else if (from === "°F" && to === "K") outputVal.value = ((val - 32) * 5/9 + 273.15).toFixed(4);
    else if (from === "K" && to === "°F") outputVal.value = ((val - 273.15) * 9/5 + 32).toFixed(4);
    else outputVal.value = val.toFixed(4);
  } else {
    let baseVal = val * unitTypes[type].units[from];
    let converted = baseVal / unitTypes[type].units[to];
    outputVal.value = converted.toFixed(6);
  }
}

inputVal.addEventListener("input", convertUnits);
fromSelect.addEventListener("change", convertUnits);
toSelect.addEventListener("change", convertUnits);


//  Equal Button
const equalsBtn = Array.from(document.querySelectorAll('button')).find(btn => btn.innerText === '=');
equalsBtn.addEventListener('click', calculate);

let calcLock = false; // prevents double-calls

// Load history from localStorage on startup (run once)
window.addEventListener("load", () => {
  const savedHistory = localStorage.getItem("calcHistory");
  if (savedHistory) {
    try {
      historyData = JSON.parse(savedHistory);
      historyList.innerHTML = historyData.length
        ? historyData.map(h => `<li>${h}</li>`).join('')
        : "<li>No history yet</li>";
    } catch (e) {
      historyData = [];
      historyList.innerHTML = "<li>No history yet</li>";
    }
  } else {
    historyList.innerHTML = "<li>No history yet</li>";
  }
});

// final calculation
function calculate() {
  if (calcLock) return;
  calcLock = true;
  setTimeout(() => { calcLock = false; }, 300);

  const originalExpr = (display.value || '').trim();

  // not evaluating empty input
  if (!originalExpr) {
    display.value = '';
    shouldClearOnNextInput = false;
    return;
  }

  let expr = originalExpr;

  // Replacements for constants, symbols, factorials, powers, etc.
  expr = expr
    .replace(/π/g, 'Math.PI')
    .replace(/\be\b/g, 'Math.E')
    .replace(/√\s*\(/g, 'Math.sqrt(')
    .replace(/(\d+)!/g, (_, n) => `factorial(${n})`)
    .replace(/(\d+)²/g, (_, n) => `Math.pow(${n},2)`)
    .replace(/(\d+)³/g, (_, n) => `Math.pow(${n},3)`)
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/\^/g, '**')
    .replace(/log\(/g, 'Math.log10(')
    .replace(/ln\(/g, 'Math.log(')
    .replace(/\babs\(/g, 'Math.abs(')
    .replace(/\bfloor\(/g, 'Math.floor(')
    .replace(/\bceil\(/g, 'Math.ceil(')
    .replace(/\|([^|]+?)\|/g, 'Math.abs($1)');

  // balance parentheses for trig/hyperbolic functions
  function balanceFuncParens(expr, funcNames) {
    for (const func of funcNames) {
      expr = expr.replace(
        new RegExp(`${func}\\(([^()]*)$`),
        (match, arg) => `${func}(${arg})`
      );
    }
    return expr;
  }
  expr = balanceFuncParens(expr, ['sin', 'cos', 'tan', 'sinh', 'cosh', 'tanh']);

  // hyperbolic functions
  expr = expr
    .replace(/sinh\(([^()]*)\)/g, (_, v) => `Math.sinh(${v})`)
    .replace(/cosh\(([^()]*)\)/g, (_, v) => `Math.cosh(${v})`)
    .replace(/tanh\(([^()]*)\)/g, (_, v) => `Math.tanh(${v})`);

  // trigonometric functions with DEG/RAD
  const toRad = v => `(${v} * Math.PI / 180)`;
  expr = expr
    .replace(/sin\(([^()]*)\)/g, (_, v) =>
      isDegMode ? `Math.sin${toRad(v)}` : `Math.sin(${v})`
    )
    .replace(/cos\(([^()]*)\)/g, (_, v) =>
      isDegMode ? `Math.cos${toRad(v)}` : `Math.cos(${v})`
    )
    .replace(/tan\(([^()]*)\)/g, (_, v) =>
      isDegMode ? `Math.tan${toRad(v)}` : `Math.tan(${v})`
    );

  // nCr / nPr (Combination, Permutation)
  expr = expr
    .replace(/(\d+)\s*C\s*(\d+)/g, (_, n, r) => `nCr(${n},${r})`)
    .replace(/(\d+)\s*P\s*(\d+)/g, (_, n, r) => `nPr(${n},${r})`);

  // auto-balance parentheses for eval for unclosed "("
  const openCount = (expr.match(/\(/g) || []).length;
  const closeCount = (expr.match(/\)/g) || []).length;
  if (openCount > closeCount) {
    expr += ')'.repeat(openCount - closeCount);
  }

  // Evaluation
  try {
    const result = eval(expr);

    const entry = `${originalExpr} = ${result}`;

    // Avoid adding duplicate consecutive entries
    const last = historyData.length ? historyData[historyData.length - 1] : null;
    if (entry !== last) {
      historyData.push(entry);
      try { localStorage.setItem("calcHistory", JSON.stringify(historyData)); } catch (e) { /* ignore storage errors */ }
      historyList.innerHTML = historyData.map(h => `<li>${h}</li>`).join('');
    }

    // show result in display AFTER history saved
    display.value = result;
    shouldClearOnNextInput = true;

  } catch (err) {
    console.error('Calculation error:', err, expr);
    display.value = 'Error';
    shouldClearOnNextInput = true;
  }
}

// Clear-history confirmation: also remove saved localStorage
function confirmClearHistory() {
  historyData = [];
  localStorage.removeItem("calcHistory");
  historyList.innerHTML = "<li>No history yet</li>";
  closeClearHistory();
}


function factorial(n) {
  if (n < 0) return NaN;
  return n <= 1 ? 1 : n * factorial(n - 1);
}

function nCr(n, r) {
  if (n < r || n < 0 || r < 0) return NaN;
  return factorial(n) / (factorial(r) * factorial(n - r));
}

function nPr(n, r) {
  if (n < r || n < 0 || r < 0) return NaN;
  return factorial(n) / factorial(n - r);
}

// globally accessible for eval()
window.nCr = nCr;
window.nPr = nPr;
window.factorial = factorial;

// Load history from localStorage on startup
window.addEventListener("load", () => {
  const savedHistory = localStorage.getItem("calcHistory");
  if (savedHistory) {
    historyData = JSON.parse(savedHistory);
    historyList.innerHTML = historyData.map(h => `<li>${h}</li>`).join('');
  }
});