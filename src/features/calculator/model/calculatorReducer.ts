import type {
	Operation,
	ComputeRequest,
} from "../../../shared/api/calculatorApi";
import type { CalculatorAction, CalculatorState } from "./calculatorTypes";

export const initialCalculatorState: CalculatorState = {
	entry: "0",
	pending: null,
	isBusy: false,
	error: null,
};

function appendDigit(entry: string, digit: number): string {
	if (digit < 0 || digit > 9 || !Number.isInteger(digit)) return entry;
	if (entry === "0") return String(digit);
	if (entry === "Error") return String(digit);
	return entry + String(digit);
}

function safeParseNumber(entry: string): number | null {
	if (entry === "" || entry === "Error") return null;
	const n = Number(entry);
	return Number.isFinite(n) ? n : null;
}

export function calculatorReducer(
	state: CalculatorState,
	action: CalculatorAction,
): CalculatorState {
	switch (action.type) {
		case "digit":
			return {
				...state,
				entry: appendDigit(state.entry, action.digit),
				error: null,
			};

		case "clear":
			return initialCalculatorState;

		case "setOp": {
			const a = safeParseNumber(state.entry);
			if (a == null)
				return { ...state, entry: "Error", error: "Invalid number" };

			return {
				...state,
				entry: "0",
				pending: { a, op: action.op },
				error: null,
			};
		}

		case "startCompute":
			return { ...state, isBusy: true, error: null };

		case "finishCompute":
			return {
				...state,
				isBusy: false,
				entry: String(action.result),
				pending: null,
				error: null,
			};

		case "failCompute":
			return {
				...state,
				isBusy: false,
				entry: "Error",
				pending: null,
				error: action.message,
			};

		default: {
			const exhaustiveCheck: never = action;
			return exhaustiveCheck;
		}
	}
}

export function prepareComputeRequest(
	state: CalculatorState,
): ComputeRequest | null {
	if (!state.pending) return null;
	const actualEntryParsed = safeParseNumber(state.entry);
	if (actualEntryParsed == null) return null;

	return {
		firstOperand: state.pending.a,
		secondOperand: actualEntryParsed,
		op: state.pending.op,
	};
}
