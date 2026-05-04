import type { Operation } from "../../../shared/api/calculatorApi";

export type PendingOperation = {
	a: number;
	op: Operation;
};

export type CalculatorState = {
	entry: string;
	pending: PendingOperation | null;
	isBusy: boolean;
	error: string | null;
};

export type CalculatorAction =
	| { type: "digit"; digit: number }
	| { type: "clear" }
	| { type: "setOp"; op: Operation }
	| { type: "startCompute" }
	| { type: "finishCompute"; result: number }
	| { type: "failCompute"; message: string };
