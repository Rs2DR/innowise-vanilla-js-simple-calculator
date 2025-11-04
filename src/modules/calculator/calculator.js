export class Calculator {
	constructor() {
		this.clearAll();
	}

	clearAll() {
		this.displayExpression = '0';
		this.prevExpression = '';
	}

	inputDigit(digit) {
		if (
			this.displayExpression === '0' ||
			this.displayExpression === 'Error' ||
			this.displayExpression === 'NaN'
		) {
			this.displayExpression = digit;
		} else {
			const lastChar =
				this.displayExpression[this.displayExpression.length - 1];

			if (lastChar.includes(')')) return;

			this.displayExpression += digit;
		}
	}

	inputDot() {
		const lastToken = this.tokenize(this.displayExpression).pop();

		if (/[+\-*/%().]/.test(lastToken)) return;

		this.displayExpression += '.';
	}

	toggleSign() {
		if (!this.displayExpression || this.displayExpression === '0') return;

		const tokens = this.tokenize(this.displayExpression.trim());
		if (tokens.length === 0) return;

		const indexOfLastToken = tokens.length - 1;
		let last = tokens[indexOfLastToken];

		if (!/^\(?-?\d+(?:\.\d+)?\)?$/.test(last)) return;

		const prev = tokens[indexOfLastToken - 1] ?? null;

		if (/^\(-.*\)$/.test(last)) {
			tokens[indexOfLastToken] = last.slice(2, -1);
		} else if (indexOfLastToken === 0 && /^-/.test(last)) {
			tokens[indexOfLastToken] = last.replace(/^-/, '');
		} else if (indexOfLastToken === 0) {
			tokens[indexOfLastToken] = `(-${last})`;
		} else if (prev === '-' && indexOfLastToken - 1 === 0) {
			tokens[indexOfLastToken - 1] = '';
		} else if (prev === '-') {
			tokens[indexOfLastToken - 1] = '+';
		} else if (prev === '+') {
			tokens[indexOfLastToken - 1] = '-';
		} else {
			tokens[indexOfLastToken] = `(-${last})`;
		}

		this.displayExpression = tokens.join('');
	}

	inputOperator(operator) {
		const lastChar = this.displayExpression[this.displayExpression.length - 1];

		if (lastChar.endsWith('.')) return;

		if ('+-*/%'.includes(lastChar)) {
			this.displayExpression = this.displayExpression.slice(0, -1) + operator;
		} else {
			this.displayExpression += operator;
		}
	}

	round(result) {
		if (result.includes('.')) {
			const [intPart, decPart] = result.split('.');
			result = `${intPart}.${decPart.slice(0, 4).replace(/0+$/, '')}`;
		}

		return result;
	}

	evaluate() {
		try {
			this.prevExpression = this.displayExpression;
			this.displayExpression = this.round(
				this.calculate(this.displayExpression).toString(),
			);
		} catch {
			this.displayExpression = 'Error';
			this.prevExpression = '';
		}
	}

	calculate(expr) {
		const tokens = this.tokenize(expr);
		const values = [];
		const ops = [];
		const precedence = { '+': 1, '-': 1, '*': 2, '/': 2, '%': 2 };

		const applyOp = (operator, b, a) => {
			a = parseFloat(a);
			b = parseFloat(b);
			switch (operator) {
				case '+':
					return a + b;
				case '-':
					return a - b;
				case '*':
					return a * b;
				case '/':
					return b === 0 ? NaN : a / b;
				case '%':
					return (a * b) / 100;
				default:
					return 0;
			}
		};

		for (let i = 0; i < tokens.length; i++) {
			let token = tokens[i];

			if (token.startsWith('(-') && token.endsWith(')')) {
				token = `-${token.slice(2, -1)}`;
			}

			if (token === '-' && i === 0) {
				const next = tokens[i + 1];
				let negToken = next;

				if (!isNaN(negToken)) {
					values.push(`-${parseFloat(negToken)}`);
					i++;
					continue;
				}
			}

			if (!isNaN(token)) {
				values.push(token);
			} else if ('+-*/%'.includes(token)) {
				while (
					ops.length &&
					precedence[ops[ops.length - 1]] >= precedence[token]
				) {
					const op = ops.pop();
					const val2 = values.pop();
					const val1 = values.pop();
					values.push(applyOp(op, val2, val1));
				}
				ops.push(token);
			}
		}

		while (ops.length) {
			const op = ops.pop();
			const val2 = values.pop();
			const val1 = values.pop();
			values.push(applyOp(op, val2, val1));
		}

		return values.pop();
	}

	tokenize(expr) {
		const tokens = [];
		let numberBuffer = '';

		for (let i = 0; i < expr.length; i++) {
			let char = expr[i];

			if ('0123456789.'.includes(char)) {
				numberBuffer += char;
			} else if (char === 'e' && numberBuffer !== '') {
				numberBuffer += char;

				if (expr[i + 1] === '+' || expr[i + 1] === '-') {
					numberBuffer += expr[i + 1];
					i++;
				}
			} else if (char === '(') {
				if (numberBuffer) {
					tokens.push(numberBuffer);
					numberBuffer = '';
				}

				let inner = '';
				while (i < expr.length && expr[i] !== ')') {
					inner += expr[i];
					i++;
				}
				inner += expr[i];
				tokens.push(inner);
				numberBuffer = '';
			} else if ('+-*/%'.includes(char)) {
				if (numberBuffer) {
					tokens.push(numberBuffer);
					numberBuffer = '';
				}
				tokens.push(char);
			}
		}

		if (numberBuffer) tokens.push(numberBuffer);

		console.log(tokens);
		return tokens;
	}
}
