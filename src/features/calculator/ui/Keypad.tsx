import React from "react";
import type { Operation } from "../../../shared/api/calculatorApi";
import { Spinner } from "../../../shared/ui/Spinner";

type Props = {
	onDigit: (d: number) => void;
	onSetOp: (op: Operation) => void;
	onClear: () => void;
	onEquals: () => void;
	disabled: boolean;
	isBusy: boolean;
};

const opButtons: Array<{ label: string; op: Operation }> = [
	{ label: "÷", op: "div" },
	{ label: "×", op: "mul" },
	{ label: "−", op: "sub" },
	{ label: "+", op: "add" },
];

export function Keypad({
	onDigit,
	onSetOp,
	onClear,
	onEquals,
	disabled,
	isBusy,
}: Props) {
	return (
		<div className="calc__keys" aria-label="keypad">
			<button
				type="button"
				className="calc__key calc__key--wide"
				onClick={onClear}
				disabled={disabled}
				aria-label="clear"
			>
				C
			</button>

			{opButtons.map(({ label, op }) => (
				<button
					key={op}
					type="button"
					className="calc__key calc__key--op"
					onClick={() => onSetOp(op)}
					disabled={disabled}
					aria-label={`op-${op}`}
				>
					{label}
				</button>
			))}

			{[7, 8, 9, 4, 5, 6, 1, 2, 3].map((digit) => (
				<button
					key={digit}
					type="button"
					className="calc__key"
					onClick={() => onDigit(digit)}
					disabled={disabled}
					aria-label={`digit-${digit}`}
				>
					{digit}
				</button>
			))}

			<button
				type="button"
				className="calc__key calc__key--wide"
				onClick={() => onDigit(0)}
				disabled={disabled}
				aria-label="digit-0"
			>
				0
			</button>

			<button
				type="button"
				className="calc__key calc__key--equals"
				onClick={onEquals}
				disabled={disabled}
				aria-label="equals"
			>
				{isBusy ? <Spinner /> : "="}
			</button>
		</div>
	);
}

export default Keypad;
