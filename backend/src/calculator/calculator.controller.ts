import { Controller } from "@nestjs/common";
import { MessagePattern, RpcException } from "@nestjs/microservices";
import type { ComputeDto } from "../dto/compute.dto";
import { DivisionByZeroError } from "../common/exceptions/calculator.exceptions";
import { CalculatorService } from "./calculator.service";

@Controller()
export class CalculatorController {
	constructor(private readonly calculatorService: CalculatorService) {}

	@MessagePattern({ cmd: "add" })
	add(data: ComputeDto): number {
		return this.calculatorService.add(data);
	}

	@MessagePattern({ cmd: "sub" })
	subtract(data: ComputeDto): number {
		return this.calculatorService.subtract(data);
	}

	@MessagePattern({ cmd: "mul" })
	multiply(data: ComputeDto): number {
		return this.calculatorService.multiply(data);
	}

	@MessagePattern({ cmd: "div" })
	divide(data: ComputeDto): number {
		try {
			return this.calculatorService.divide(data);
		} catch (error) {
			if (error instanceof DivisionByZeroError) {
				throw new RpcException(error.message);
			}
			throw error;
		}
	}
}
