import {
	createHttpCalculatorApi,
	createMockCalculatorApi,
} from "../shared/api/calculatorApi";
import { Calculator } from "../features/calculator/ui/Calculator";
import "./app.css";

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
const api =
	import.meta.env.MODE === "test" || !apiBaseUrl
		? createMockCalculatorApi({ delayMs: 150 })
		: createHttpCalculatorApi(apiBaseUrl);

export function App() {
	return (
		<main className="app">
			<h1 className="app__title">Calculator</h1>
			<Calculator api={api} />
		</main>
	);
}
