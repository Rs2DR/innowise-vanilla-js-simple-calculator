import { Calculator } from './calculator.js';

const displayExp = document.querySelector('.calculator__expression');
const displayRes = document.querySelector('.calculator__result');
const clearBtn = document.querySelector('[data-action="clear"]');
const buttons = document.querySelectorAll('.calculator__button');

const calc = new Calculator();

buttons.forEach(btn => {
	btn.addEventListener('click', () => {
		const value = btn.dataset.value;
		const operator = btn.dataset.operator;
		const action = btn.dataset.action;

		if (value !== undefined) {
			if (value === '.') calc.inputDot();
			else calc.inputDigit(value);
		} else if (operator !== undefined) {
			if (operator === '=') calc.evaluate();
			else calc.inputOperator(operator);
		} else if (action !== undefined) {
			switch (action) {
				case 'clear':
					calc.clearAll();
					break;
				case 'sign':
					calc.toggleSign();
					break;
				case 'percent':
					calc.inputOperator('%');
					break;
			}
		}

		displayExp.textContent = calc.prevExpression;
		displayRes.textContent = calc.displayExpression;

		displayRes.scrollLeft = displayRes.scrollWidth;
		displayExp.scrollLeft = displayExp.scrollWidth;

		if (calc.displayExpression !== '0' || calc.prevExpression) {
			clearBtn.textContent = 'C';
		} else {
			clearBtn.textContent = 'AC';
		}
	});
});
