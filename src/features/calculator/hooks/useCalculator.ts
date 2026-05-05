import { useCallback, useEffect, useRef, useState } from "react";
import type { ComputeRequest } from "../../../shared/api/calculatorApi";
import type { CalculatorService } from "../../../shared/api/calculatorService";

export type LoadingState = "idle" | "loading" | "success" | "error";

export type UseCalculatorResult = {
	data: number | null;
	error: string | null;
	loadingState: LoadingState;
	compute: (request: ComputeRequest) => void;
};

export function useCalculator(service: CalculatorService): UseCalculatorResult {
	const [data, setData] = useState<number | null>(null);
	const [error, setError] = useState<string | null>(null);
	const [loadingState, setLoadingState] = useState<LoadingState>("idle");
	const abortRef = useRef<AbortController | null>(null);
	const mountedRef = useRef(true);

	useEffect(() => {
		return () => {
			mountedRef.current = false;
			abortRef.current?.abort();
		};
	}, []);

	const compute = useCallback(
		(request: ComputeRequest) => {
			abortRef.current?.abort();
			const controller = new AbortController();
			abortRef.current = controller;

			if (mountedRef.current) {
				setLoadingState("loading");
				setError(null);
				setData(null);
			}

			service
				.compute(request, controller.signal)
				.then((result) => {
					if (!mountedRef.current || controller.signal.aborted) return;
					setData(result);
					setLoadingState("success");
				})
				.catch((err) => {
					if (!mountedRef.current || controller.signal.aborted) return;
					const message = err instanceof Error ? err.message : "Compute failed";
					setError(message);
					setLoadingState("error");
				});
		},
		[service],
	);

	return { data, error, loadingState, compute };
}
