import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMockCalculatorApi } from "../../../shared/api/calculatorApi";
import type { CalculatorService } from "../../../shared/api/calculatorService";
import { Calculator } from "./Calculator";
import ToastProvider from "../../../shared/ui/ToastProvider";

describe("<Calculator /> component", () => {
	it("computes 1 + 2 = 3 via API", async () => {
		const api = createMockCalculatorApi({ delayMs: 0 });
		const service: CalculatorService = {
			compute: (request) => api.compute(request),
		};
		render(
			<ToastProvider>
				<Calculator service={service} />
			</ToastProvider>,
		);

		const user = userEvent.setup();

		await user.click(screen.getByLabelText("digit-1"));
		await user.click(screen.getByLabelText("op-add"));
		await user.click(screen.getByLabelText("digit-2"));
		await user.click(screen.getByLabelText("equals"));

		expect(screen.getByLabelText("display")).toHaveTextContent("3");
	});

	it("shows an error on division by zero", async () => {
		const api = createMockCalculatorApi({ delayMs: 0 });
		const service: CalculatorService = {
			compute: (request) => api.compute(request),
		};
		render(
			<ToastProvider>
				<Calculator service={service} />
			</ToastProvider>,
		);

		const user = userEvent.setup();

		await user.click(screen.getByLabelText("digit-1"));
		await user.click(screen.getByLabelText("op-div"));
		await user.click(screen.getByLabelText("digit-0"));
		await user.click(screen.getByLabelText("equals"));

		expect(screen.getByLabelText("display")).toHaveTextContent("Error");
		expect(screen.getByLabelText("error")).toHaveTextContent(
			"Division by zero",
		);
	});
});
