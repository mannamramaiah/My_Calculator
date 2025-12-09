let num1Input = document.getElementById('num1');
let currentInput = '';
let operator = '';
let firstNum = 0;  // Initialize to 0 for chain operations
let shouldResetDisplay = false;  // Flag to clear display after operation


const buttons = document.querySelectorAll('.main button');

buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        let value = e.target.textContent;

        // Handle number input (0-9)
        if (!isNaN(value) && value !== '') {
            if (shouldResetDisplay) {
                currentInput = value;
                shouldResetDisplay = false;
            } else {
                currentInput += value;
            }
            num1Input.value = currentInput;
        }
        // Handle clear
        else if (button.classList.contains('clear')) {
            currentInput = '';
            operator = '';
            firstNum = 0;
            shouldResetDisplay = false;
            num1Input.value = '';
        }
        // Handle operators (+, -, *, /)
        else if (['+', '-', '*', '/'].includes(value)) {
            if (currentInput !== '' || firstNum !== 0) {
                // Calculate previous operation if we have input
                if (currentInput !== '' && firstNum !== 0 && operator !== '') {
                    let secondNum = parseFloat(currentInput);
                    firstNum = performCalculation(firstNum, secondNum, operator);
                    num1Input.value = firstNum;
                } else {
                    // First operator, just store first number
                    firstNum = parseFloat(currentInput || firstNum);
                }
                
                operator = value;
                currentInput = '';
                shouldResetDisplay = true;
            }
        }
        // Handle equals (=)
        else if (button.classList.contains('equal')) {
            if (firstNum !== 0 && currentInput !== '') {
                let secondNum = parseFloat(currentInput);
                let result = performCalculation(firstNum, secondNum, operator);
                num1Input.value = result;
                
                // Keep result for further chaining
                firstNum = result;
                currentInput = '';
                operator = '';
                shouldResetDisplay = true;
            }
        }
    });
});

// Separate calculation function for reusability
function performCalculation(a, b, op) {
    switch(op) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        case '/': return b === 0 ? 'Error' : a / b;
        default: return a;
    }
}
