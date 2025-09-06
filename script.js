const inputBox = document.getElementById('inputBox');
const buttons = document.querySelectorAll('button');

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.getAttribute('data-value');
        if (button.id === 'clear') {
            inputBox.value = '0';
        } else if (button.id === 'backspace') {
            if (inputBox.value.length > 1) {
                inputBox.value = inputBox.value.slice(0, -1);
            } else {
                inputBox.value = '0';
            }
        } else if (button.id === 'percent') {
            // convert to percentage
            if (inputBox.value !== '0') {
                inputBox.value = String(parseFloat(inputBox.value) / 100);
            }
        } else if (button.id === 'equals') {
            try {
                // Evaluate the expression safely
                let expression = inputBox.value;
                expression = expression.replace(/÷/g, '/').replace(/×/g, '*');
                const result = eval(expression);
                inputBox.value = result;
            } catch (e) {
                inputBox.value = "Error";
            }
        } else {
            // Append numbers and operators
            if (inputBox.value === '0' && !button.classList.contains('operator')) {
                inputBox.value = value;
            } else {
                inputBox.value += value;
            }
        }
    });
});
