import { Injectable } from "@nestjs/common";
import type { ComputeDto } from "../dto/compute.dto";
import { DivisionByZeroError } from "../common/exceptions/calculator.exceptions";

@Injectable()
export class CalculatorService {
	add({ firstOperand, secondOperand }: ComputeDto): number {
		return firstOperand + secondOperand;
	}

	subtract({ firstOperand, secondOperand }: ComputeDto): number {
		return firstOperand - secondOperand;
	}

	multiply({ firstOperand, secondOperand }: ComputeDto): number {
		return firstOperand * secondOperand;
	}

	divide({ firstOperand, secondOperand }: ComputeDto): number {
		if (secondOperand === 0) throw new DivisionByZeroError();
		return firstOperand / secondOperand;
	}
}
