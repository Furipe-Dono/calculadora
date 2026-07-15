document.addEventListener('DOMContentLoaded', function() {
    const display = document.getElementById('display');
    const buttons = document.querySelectorAll('.buttons button'); 

    function handleClick(event) {
        const button = event.currentTarget;
        const action = button.dataset.action; 
        const value = button.dataset.val;

        if (action === 'clear') {
            clearDisplay();
        } else if (action === 'delete') {
            deleteLastChar();
        } else if (action === 'calculate') {
            calculate();
        } else if (value !== undefined) {
            appendToDisplay(value);
        }
    }

    function appendToDisplay(value) {
        if (display.value === 'Error') {
            display.value = '';
        }
        display.value += value;
    }

    function clearDisplay() {
        display.value = '';
    }

    function deleteLastChar() {
        display.value = display.value.slice(0, -1);
    }

    function calculate() {
        if (!display.value) return; 

        try {
            const result = Function(`"use strict"; return (${display.value})`)();
            
            if (result === Infinity || result === -Infinity || isNaN(result)) {
                display.value = 'Error';
            } else {
                display.value = Math.round(result * 100000000) / 100000000;
            }
        } catch (error) {
            display.value = 'Error';
        }
    }

    buttons.forEach(button => {
        button.addEventListener('click', handleClick);
    });
});