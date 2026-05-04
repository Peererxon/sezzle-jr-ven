import React, {
	createContext,
	useCallback,
	useContext,
	useMemo,
	useState,
} from "react";
import "./Toast.css";

type ToastType = "error" | "info";

type ToastItem = {
	id: number;
	type: ToastType;
	message: string;
};

type ToastContextValue = {
	error: (message: string) => void;
	info: (message: string) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
	const [toasts, setToasts] = useState<ToastItem[]>([]);
	const nextId = React.useRef(1);

	const remove = useCallback((id: number) => {
		setToasts((s) => s.filter((t) => t.id !== id));
	}, []);

	const push = useCallback(
		(type: ToastType, message: string) => {
			const id = nextId.current++;
			setToasts((s) => [{ id, type, message }, ...s]);
			// auto-dismiss
			setTimeout(() => remove(id), 3000);
		},
		[remove],
	);

	const value = useMemo(
		() => ({
			error: (m: string) => push("error", m),
			info: (m: string) => push("info", m),
		}),
		[push],
	);

	return (
		<ToastContext.Provider value={value}>
			{children}
			<div className="toast-container" aria-live="polite" aria-atomic="false">
				{toasts.map((t) => (
					<div
						key={t.id}
						className={`toast toast--${t.type}`}
						role={t.type === "error" ? "alert" : "status"}
					>
						{t.message}
					</div>
				))}
			</div>
		</ToastContext.Provider>
	);
};

export function useRawToast() {
	const ctx = useContext(ToastContext);
	if (!ctx) throw new Error("useRawToast must be used within ToastProvider");
	return ctx;
}

export default ToastProvider;
