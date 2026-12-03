function appendValue(val) {
    document.getElementById('display').value += val;
}

function clearDisplay() {
    document.getElementById('display').value = '';
}

function deleteLast() {
    const display = document.getElementById('display');
    display.value = display.value.slice(0, -1);
}

function evaluateExpression(expression) {
    if (!expression || expression.trim() === '') {
        return '';
    }
    try {
        const result = eval(expression);
        if (!isFinite(result)) {
            return 'Error';
        }
        return result;
    } catch (e) {
        return 'Error';
    }
}


function calculate() {
    const display = document.getElementById('display');
    display.value = evaluateExpression(display.value);
}