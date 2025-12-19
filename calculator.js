let display = document.getElementById('display');
let currentInput = '0';
let shouldResetDisplay = false;

function updateDisplay() {
  display.textContent = currentInput;
}

function appendToDisplay(value) {
  if (shouldResetDisplay) {
    currentInput = '';
    shouldResetDisplay = false;
  }
  
  if (currentInput === '0' && value !== '.') {
    currentInput = value;
  } else {
    currentInput += value;
  }
  
  updateDisplay();
}

function clearDisplay() {
  currentInput = '0';
  shouldResetDisplay = false;
  updateDisplay();
}

function deleteLast() {
  if (currentInput.length > 1) {
    currentInput = currentInput.slice(0, -1);
  } else {
    currentInput = '0';
  }
  updateDisplay();
}

function calculate() {
  try {
    // Replace × with * for calculation
    let expression = currentInput.replace(/×/g, '*');
    let result = eval(expression);
    
    // Handle division by zero and invalid results
    if (!isFinite(result)) {
      currentInput = 'Error';
      shouldResetDisplay = true;
      updateDisplay();
      return;
    }
    
    // Round to avoid floating point precision issues
    let roundedResult = parseFloat(result.toFixed(10));
    
    // Special Easter egg: ANY result that equals 143 = I LOVE YOU
    if (roundedResult === 143) {
      currentInput = 'I LOVE YOU';
      shouldResetDisplay = true;
      updateDisplay();
      
      // Add a special heart animation
      display.style.color = '#ff69b4';
      display.style.textShadow = '0 0 20px rgba(255, 105, 180, 0.8)';
      
      setTimeout(() => {
        display.style.color = '#00ff88';
        display.style.textShadow = '0 0 15px rgba(0, 255, 136, 0.6)';
      }, 3000);
      
      return;
    }
    
    // Show normal result
    currentInput = roundedResult.toString();
    shouldResetDisplay = true;
    updateDisplay();
    
  } catch (error) {
    currentInput = 'Error';
    shouldResetDisplay = true;
    updateDisplay();
  }
}

// Keyboard support
document.addEventListener('keydown', function(event) {
  const key = event.key;
  
  if (key >= '0' && key <= '9' || key === '.') {
    appendToDisplay(key);
  } else if (key === '+' || key === '-' || key === '/' || key === '*') {
    appendToDisplay(key === '*' ? '×' : key);
  } else if (key === 'Enter' || key === '=') {
    calculate();
  } else if (key === 'Escape' || key === 'c' || key === 'C') {
    clearDisplay();
  } else if (key === 'Backspace') {
    deleteLast();
  }
});

// Welcome message
setTimeout(() => {
  display.textContent = 'AARON';
  setTimeout(() => {
    display.textContent = '0';
  }, 1500);
}, 500);