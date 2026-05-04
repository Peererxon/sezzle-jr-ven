import { useRawToast } from "./ToastProvider";

export function useToast() {
	const ctx = useRawToast();
	return {
		error: ctx.error,
		info: ctx.info,
	};
}

export default useToast;
