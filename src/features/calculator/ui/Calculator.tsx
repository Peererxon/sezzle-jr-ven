import { useReducer } from "react";
import type { CalculatorApi } from "../../../shared/api/calculatorApi";
import {
	calculatorReducer,
	initialCalculatorState,
	prepareComputeRequest,
} from "../model/calculatorReducer";
import "./Calculator.css";
import Display from "./Display";
import Keypad from "./Keypad";
import { useToast } from "../../../shared/ui/useToast";

type Props = { api: CalculatorApi };

export function Calculator({ api }: Props) {
	const [state, dispatch] = useReducer(
		calculatorReducer,
		initialCalculatorState,
	);
	const toast = useToast();

	async function onEquals() {
		if (state.isBusy) return;

		const request = prepareComputeRequest(state);
		if (!request) return;

		dispatch({ type: "startCompute" });
		try {
			const result = await api.compute(request);
			dispatch({ type: "finishCompute", result });
		} catch (e) {
			const message = e instanceof Error ? e.message : "Compute failed";
			dispatch({ type: "failCompute", message });
			try {
				toast.error(message);
			} catch (_) {
				console.error("Error showing toast on calculator" + _);
			}
		}
	}

	return (
		<div className="calc" aria-label="calculator">
			<Display entry={state.entry} error={state.error} />
			<Keypad
				onDigit={(d) => dispatch({ type: "digit", digit: d })}
				onSetOp={(op) => dispatch({ type: "setOp", op })}
				onClear={() => dispatch({ type: "clear" })}
				onEquals={onEquals}
				disabled={state.isBusy}
				isBusy={state.isBusy}
			/>
		</div>
	);
}
