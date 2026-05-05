import { useMemo } from "react";
import { useRawToast } from "./ToastProvider";

export function useToast() {
	const ctx = useRawToast();
	return useMemo(
		() => ({
			error: ctx.error,
			info: ctx.info,
		}),
		[ctx],
	);
}

export default useToast;
