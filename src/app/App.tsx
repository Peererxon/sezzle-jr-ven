import { createMockCalculatorApi } from "../shared/api/calculatorApi";
import { Calculator } from "../features/calculator/ui/Calculator";
import "./app.css";

const api = createMockCalculatorApi({ delayMs: 150 });

export function App() {
	return (
		<main className="app">
			<h1 className="app__title">Calculator</h1>
			<Calculator api={api} />
		</main>
	);
}
