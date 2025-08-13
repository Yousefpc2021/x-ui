const display = document.getElementById('display');

function appendToDisplay(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = '';
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = 'Error';
    }
}

function calculateScientific(fn) {
    try {
        const value = eval(display.value);
        switch (fn) {
            case 'Math.sin':
                display.value = Math.sin(value);
                break;
            case 'Math.cos':
                display.value = Math.cos(value);
                break;
            case 'Math.tan':
                display.value = Math.tan(value);
                break;
            case 'Math.log':
                display.value = Math.log(value);
                break;
            case 'Math.sqrt':
                display.value = Math.sqrt(value);
                break;
        }
    } catch (error) {
        display.value = 'Error';
    }
}
