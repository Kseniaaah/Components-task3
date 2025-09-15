import React from 'react';
import styles from './app.module.css'
import { useState } from 'react'

export const App = () => {
	const [operand1, setOperand1] = useState('');
	const [operator, setOperator] = useState('');
	const [operand2, setOperand2] = useState('');
	const [isResult, setIsResult] = useState(false);

	const BUTTONS = [
		{type: 'number' , value: '7'},
		{type: 'number' , value: '8'},
		{type: 'number' , value: '9'},
		{type: 'action' , value: 'C'},

		{type: 'number' , value: '4'},
		{type: 'number' , value: '5'},
		{type: 'number' , value: '6'},
		{type: 'operator' , value: '-'},

		{type: 'number' , value: '1'},
		{type: 'number' , value: '2'},
		{type: 'number' , value: '3'},
		{type: 'operator' , value: '+'},

		{type: 'number' , value: '0'},
		{type: 'action' , value: '='},
	];

	const onButtonClick = (button) => {
		if (button.type === 'number') {
			if (!operator) {
  				setOperand1(isResult ? button.value : operand1 + button.value);
			} else {
  				setOperand2(operand2 + button.value);
			}
			setIsResult(false);
		}

		if (button.type === 'operator') {
			if (operand1) {
				setOperator(button.value);
				setIsResult(false);
			}
		}

		if (button.type === 'action') {
			if (button.value === 'C') {
				setOperand1('');
      			setOperator('');
      			setOperand2('');
				setIsResult(false);
			}

			if (button.value === '=') {
				const num1 = Number(operand1);
				const num2 = Number(operand2);
				let result = 0;

				if (operator === '+') {
					result = num1 + num2;
				}

				if (operator === '-') {
					result = num1 - num2;
				}

				setOperand1(String(result));
      			setOperator('');
      			setOperand2('');
				setIsResult(true);
			}
		}
	};

	return (
		<div className={styles.app}>
			<div className={styles.container}>
				<div className={`${styles.display} ${isResult ? styles.result : ''}`}>
					{operand1}{operator}{operand2}
				</div>

				<div className={styles.buttonsContainer}>
					{BUTTONS.map((button, index) => (
						<button
							key={index}
							className={`
								${styles.button}
								${button.type === 'number' ? styles.buttonNumber :
    								button.type === 'operator' ? styles.buttonOperator :
    								styles.buttonAction
								}
								${button.value === '0' ? styles.zeroButton : ''}
							`}
							onClick={() => onButtonClick(button)}
						>
							{button.value}
						</button>)
					)}
				</div>
			</div>
		</div>
	)
};


