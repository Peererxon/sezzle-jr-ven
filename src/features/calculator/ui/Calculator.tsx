import { useReducer } from "react";
import type {
	CalculatorApi,
	Operation,
} from "../../../shared/api/calculatorApi";
import {
	calculatorReducer,
	initialCalculatorState,
	prepareComputeRequest,
} from "../model/calculatorReducer";
import "./Calculator.css";

type Props = {
	api: CalculatorApi;
};

const opButtons: Array<{ label: string; op: Operation }> = [
	{ label: "÷", op: "div" },
	{ label: "×", op: "mul" },
	{ label: "−", op: "sub" },
	{ label: "+", op: "add" },
];

export function Calculator({ api }: Props) {
	const [state, dispatch] = useReducer(
		calculatorReducer,
		initialCalculatorState,
	);

	async function onEquals() {
		const operands = prepareComputeRequest(state);
		if (!operands || state.isBusy) return;

		dispatch({ type: "startCompute" });

		try {
			const result = await api.compute(operands);
			dispatch({ type: "finishCompute", result });
		} catch (e) {
			const message = e instanceof Error ? e.message : "Compute failed";
			dispatch({ type: "failCompute", message });
		}
	}
	const operationInCourse =
		state.pending?.op &&
		opButtons.find((optButton) => optButton.op === state.pending.op).label;
	return (
		<div className="calc" aria-label="calculator">
			<div className="calc__displayWrap">
				<output className="calc__display" aria-label="display">
					{state.entry} {operationInCourse} {state.pending?.a}
				</output>
				{state.error ? (
					<div className="calc__error" aria-label="error">
						{state.error}
					</div>
				) : null}
			</div>

			<div className="calc__keys" aria-label="keypad">
				<button
					type="button"
					className="calc__key calc__key--wide"
					onClick={() => dispatch({ type: "clear" })}
					disabled={state.isBusy}
					aria-label="clear"
				>
					C
				</button>

				{opButtons.map(({ label, op }) => (
					<button
						key={op}
						type="button"
						className="calc__key calc__key--op"
						onClick={() => dispatch({ type: "setOp", op })}
						disabled={state.isBusy}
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
						onClick={() => dispatch({ type: "digit", digit })}
						disabled={state.isBusy}
						aria-label={`digit-${digit}`}
					>
						{digit}
					</button>
				))}

				<button
					type="button"
					className="calc__key calc__key--wide"
					onClick={() => dispatch({ type: "digit", digit: 0 })}
					disabled={state.isBusy}
					aria-label="digit-0"
				>
					0
				</button>

				<button
					type="button"
					className="calc__key calc__key--equals"
					onClick={onEquals}
					disabled={state.isBusy}
					aria-label="equals"
				>
					=
				</button>
			</div>
		</div>
	);
}
