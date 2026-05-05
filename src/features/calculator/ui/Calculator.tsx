import { useEffect, useReducer } from "react";
import {
	calculatorReducer,
	initialCalculatorState,
	prepareComputeRequest,
} from "../model/calculatorReducer";
import "./Calculator.css";
import Display from "./Display";
import Keypad from "./Keypad";
import { useToast } from "../../../shared/ui/useToast";
import { useCalculator } from "../hooks/useCalculator";
import type { CalculatorService } from "../../../shared/api/calculatorService";

type Props = { service: CalculatorService };

export function Calculator({ service }: Props) {
	const [state, dispatch] = useReducer(
		calculatorReducer,
		initialCalculatorState,
	);
	const toast = useToast();
	const { data, error, loadingState, compute } = useCalculator(service);

	useEffect(() => {
		if (loadingState === "loading") {
			dispatch({ type: "startCompute" });
		}
	}, [loadingState]);

	useEffect(() => {
		if (loadingState === "success" && data !== null) {
			dispatch({ type: "finishCompute", result: data });
		}
	}, [data, loadingState]);

	useEffect(() => {
		if (loadingState !== "error" || !error) return;
		dispatch({ type: "failCompute", message: error });
		try {
			toast.error(error);
		} catch (_) {
			console.error("Error showing toast on calculator" + _);
		}
	}, [error, loadingState, toast]);

	function onEquals() {
		if (state.isBusy) return;

		const request = prepareComputeRequest(state);
		if (!request) return;

		compute(request);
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
