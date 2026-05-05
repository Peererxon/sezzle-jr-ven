import type { ComputeRequest } from "./calculatorApi";
import type { HttpClient } from "../http/httpClient";

export interface CalculatorService {
	compute(request: ComputeRequest, signal?: AbortSignal): Promise<number>;
}

type HttpComputeResponse = {
	result: number;
};

export function createCalculatorHttpService(
	baseUrl: string,
	httpClient: HttpClient,
): CalculatorService {
	const trimmedBaseUrl = baseUrl.replace(/\/$/, "");

	return {
		async compute(request: ComputeRequest, signal?: AbortSignal) {
			const data = await httpClient.post<HttpComputeResponse>(
				`${trimmedBaseUrl}/calc/${request.op}`,
				{
					body: {
						firstOperand: request.firstOperand,
						secondOperand: request.secondOperand,
					},
					signal,
				},
			);

			return data.result;
		},
	};
}
