function calculate(operation) {
    const num1 = parseFloat(document.getElementById('num1').value);
    const num2 = parseFloat(document.getElementById('num2').value);
    const resultElement = document.getElementById('result');
    let result;

    if (isNaN(num1) || isNaN(num2)) {
        resultElement.textContent = "Error: Please enter valid numbers.";
        return;
    }

    switch (operation) {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '*':
            result = num1 * num2;
            break;
        case '/':
            if (num2 === 0) {
                resultElement.textContent = "Error: Division by Zero";
                return;
            }
            result = num1 / num2;
            break;
        default:
            resultElement.textContent = "Error: Invalid operation.";
            return;
    }
    resultElement.textContent = "Result: " + result;
}