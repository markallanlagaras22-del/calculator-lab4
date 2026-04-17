// Calculator variables
let currentInput = '0';
let previousInput = '';
let operation = null;
let shouldResetDisplay = false;

// DOM elements
const display = document.getElementById('display');
const history = document.getElementById('history');

// Initialize the calculator
function init() {
    updateDisplay();
    attachButtonListeners();
    attachKeyboardSupport();
}

// Update display
function updateDisplay() {
    display.value = currentInput;
    
    // Add animation effect
    display.style.transform = 'scale(1.02)';
    setTimeout(() => {
        display.style.transform = 'scale(1)';
    }, 100);
}

// Update history display
function updateHistory() {
    if (previousInput && operation) {
        const opSymbol = getOperationSymbol(operation);
        history.textContent = `${previousInput} ${opSymbol} ${currentInput}`;
    } else {
        history.textContent = '';
    }
}

// Get operation symbol
function getOperationSymbol(op) {
    const symbols = {
        '+': '+',
        '-': '-',
        '*': '×',
        '/': '÷'
    };
    return symbols[op] || op;
}

// Handle number input
function inputNumber(number) {
    if (shouldResetDisplay) {
        currentInput = number;
        shouldResetDisplay = false;
    } else {
        if (currentInput === '0' && number !== '.') {
            currentInput = number;
        } else {
            currentInput += number;
        }
    }
    updateDisplay();
}

// Handle decimal point
function inputDecimal() {
    if (shouldResetDisplay) {
        currentInput = '0.';
        shouldResetDisplay = false;
    } else if (!currentInput.includes('.')) {
        currentInput += '.';
    }
    updateDisplay();
}

// Clear everything
function clearAll() {
    currentInput = '0';
    previousInput = '';
    operation = null;
    shouldResetDisplay = false;
    history.textContent = '';
    updateDisplay();
}

// Backspace functionality
function backspace() {
    if (shouldResetDisplay) {
        clearAll();
        return;
    }
    
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateDisplay();
}

// Handle operator
function handleOperator(op) {
    if (operation !== null && !shouldResetDisplay) {
        calculate();
    }
    
    previousInput = currentInput;
    operation = op;
    shouldResetDisplay = true;
    updateHistory();
}

// Calculate result
function calculate() {
    if (operation === null || shouldResetDisplay) return;
    
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    
    if (isNaN(prev) || isNaN(current)) return;
    
    try {
        switch (operation) {
            case '+':
                result = prev + current;
                break;
            case '-':
                result = prev - current;
                break;
            case '*':
                result = prev * current;
                break;
            case '/':
                if (current === 0) {
                    throw new Error('Division by zero');
                }
                result = prev / current;
                break;
            default:
                return;
        }
        
        // Round to avoid floating point issues
        result = Math.round(result * 1000000) / 1000000;
        
        currentInput = result.toString();
        operation = null;
        previousInput = '';
        shouldResetDisplay = true;
        history.textContent = '';
        updateDisplay();
        
        // Success animation
        display.style.borderColor = '#48bb78';
        setTimeout(() => {
            display.style.borderColor = '#e0e0e0';
        }, 500);
        
    } catch (error) {
        // Error handling for division by zero
        showError('Cannot divide by zero');
        clearAll();
    }
}

// Show error message
function showError(message) {
    display.value = 'Error';
    display.classList.add('error');
    setTimeout(() => {
        display.classList.remove('error');
        clearAll();
    }, 1500);
}

// Attach button click listeners
function attachButtonListeners() {
    // Number buttons
    document.querySelectorAll('.btn-number').forEach(button => {
        button.addEventListener('click', () => {
            const number = button.getAttribute('data-num');
            if (number === '.') {
                inputDecimal();
            } else {
                inputNumber(number);
            }
        });
    });
    
    // Operator buttons
    document.getElementById('add').addEventListener('click', () => handleOperator('+'));
    document.getElementById('subtract').addEventListener('click', () => handleOperator('-'));
    document.getElementById('multiply').addEventListener('click', () => handleOperator('*'));
    document.getElementById('divide').addEventListener('click', () => handleOperator('/'));
    
    // Clear button
    document.getElementById('clear').addEventListener('click', clearAll);
    
    // Backspace button
    document.getElementById('backspace').addEventListener('click', backspace);
    
    // Equals button
    document.getElementById('equals').addEventListener('click', calculate);
}

// Keyboard support
function attachKeyboardSupport() {
    document.addEventListener('keydown', (event) => {
        const key = event.key;
        
        // Numbers
        if (/[0-9]/.test(key)) {
            event.preventDefault();
            inputNumber(key);
        }
        // Decimal point
        else if (key === '.') {
            event.preventDefault();
            inputDecimal();
        }
        // Operators
        else if (key === '+') {
            event.preventDefault();
            handleOperator('+');
        }
        else if (key === '-') {
            event.preventDefault();
            handleOperator('-');
        }
        else if (key === '*') {
            event.preventDefault();
            handleOperator('*');
        }
        else if (key === '/') {
            event.preventDefault();
            handleOperator('/');
        }
        // Enter for equals
        else if (key === 'Enter' || key === '=') {
            event.preventDefault();
            calculate();
        }
        // Escape for clear
        else if (key === 'Escape') {
            event.preventDefault();
            clearAll();
        }
        // Backspace
        else if (key === 'Backspace') {
            event.preventDefault();
            backspace();
        }
    });
}

// Start the calculator
init();