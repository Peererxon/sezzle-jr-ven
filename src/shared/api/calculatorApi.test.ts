import { createMockCalculatorApi } from "./calculatorApi";

describe("createMockCalculatorApi", () => {
	it("adds", async () => {
		const api = createMockCalculatorApi({ delayMs: 0 });
		await expect(
			api.compute({ firstOperand: 1, secondOperand: 2, op: "add" }),
		).resolves.toBe(3);
	});

	it("subtracts", async () => {
		const api = createMockCalculatorApi({ delayMs: 0 });
		await expect(
			api.compute({ firstOperand: 7, secondOperand: 5, op: "sub" }),
		).resolves.toBe(2);
	});

	it("multiplies", async () => {
		const api = createMockCalculatorApi({ delayMs: 0 });
		await expect(
			api.compute({ firstOperand: 3, secondOperand: 4, op: "mul" }),
		).resolves.toBe(12);
	});

	it("divides", async () => {
		const api = createMockCalculatorApi({ delayMs: 0 });
		await expect(
			api.compute({ firstOperand: 8, secondOperand: 2, op: "div" }),
		).resolves.toBe(4);
	});

	it("fails on division by zero", async () => {
		const api = createMockCalculatorApi({ delayMs: 0 });
		await expect(
			api.compute({ firstOperand: 1, secondOperand: 0, op: "div" }),
		).rejects.toThrow("Division by zero");
	});
});
