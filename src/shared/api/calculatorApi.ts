export type Operation = "add" | "sub" | "mul" | "div";

export type ComputeRequest = {
	firstOperand: number;
	secondOperand: number;
	op: Operation;
};

export interface CalculatorApi {
	compute(request: ComputeRequest): Promise<number>;
}

export type CreateMockCalculatorApiOptions = {
	delayMs?: number;
};

function computeSync({
	firstOperand,
	secondOperand,
	op,
}: ComputeRequest): number {
	switch (op) {
		case "add":
			return firstOperand + secondOperand;
		case "sub":
			return firstOperand - secondOperand;
		case "mul":
			return firstOperand * secondOperand;
		case "div":
			if (secondOperand === 0) throw new Error("Division by zero");
			return firstOperand / secondOperand;
		default: {
			const exhaustiveCheck: never = op;
			return exhaustiveCheck;
		}
	}
}

export function createMockCalculatorApi(
	options: CreateMockCalculatorApiOptions = {},
): CalculatorApi {
	const delayMs = options.delayMs ?? 200;

	return {
		async compute(request) {
			if (delayMs <= 0) return computeSync(request);

			await new Promise<void>((resolve) => {
				setTimeout(() => resolve(), delayMs);
			});

			return computeSync(request);
		},
	};
}

type HttpComputeResponse = {
	result: number;
};

type HttpErrorResponse = {
	message?: string;
};

export function createHttpCalculatorApi(baseUrl: string): CalculatorApi {
	const trimmedBaseUrl = baseUrl.replace(/\/$/, "");

	return {
		async compute(request) {
			const response = await fetch(`${trimmedBaseUrl}/calc/${request.op}`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					firstOperand: request.firstOperand,
					secondOperand: request.secondOperand,
				}),
			});

			if (!response.ok) {
				let errorMessage = "Compute failed";
				try {
					const errorBody = (await response.json()) as HttpErrorResponse;
					if (errorBody.message) errorMessage = errorBody.message;
				} catch (_) {
					console.error("Error parsing error response from calculator API" + _);
				}
				throw new Error(errorMessage);
			}

			const data = (await response.json()) as HttpComputeResponse;
			return data.result;
		},
	};
}
