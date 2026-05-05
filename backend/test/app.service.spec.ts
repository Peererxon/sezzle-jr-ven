import { beforeEach, describe, expect, it, vi } from "vitest";
import { AppService } from "../src/app.service";
import { DivisionByZeroError } from "../src/common/exceptions/calculator.exceptions";
import { CalculatorService } from "../src/calculator/calculator.service";

describe("CalculatorService", () => {
	let service: CalculatorService;

	beforeEach(() => {
		service = new CalculatorService();
	});

	describe("add", () => {
		it("Should add two operands", () => {
			expect(service.add({ firstOperand: 2, secondOperand: 3 })).toBe(5);
		});
	});

	describe("subtract", () => {
		it("Should subtract two operands", () => {
			expect(service.subtract({ firstOperand: 5, secondOperand: 3 })).toBe(2);
		});
	});

	describe("multiply", () => {
		it("Should multiply two operands", () => {
			expect(service.multiply({ firstOperand: 4, secondOperand: 3 })).toBe(12);
		});
	});

	describe("divide", () => {
		it("Should divide two operands", () => {
			expect(service.divide({ firstOperand: 10, secondOperand: 2 })).toBe(5);
		});

		it("Should throw an error if divided by 0", () => {
			expect(() =>
				service.divide({ firstOperand: 10, secondOperand: 0 }),
			).toThrow(DivisionByZeroError);
		});
	});
});
