import { createCalculatorHttpService } from "../shared/api/calculatorService";
import { FetchHttpClient } from "../shared/http/httpClient";
import { Calculator } from "../features/calculator/ui/Calculator";
import "./app.css";

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000";
const httpClient = new FetchHttpClient();
const calculatorService = createCalculatorHttpService(apiBaseUrl, httpClient);

export function App() {
	return (
		<main className="app">
			<h1 className="app__title">Calculator</h1>
			<Calculator service={calculatorService} />
		</main>
	);
}
