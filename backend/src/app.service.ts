import { Injectable } from "@nestjs/common";
import type { ComputeDto } from "./dto/compute.dto";

@Injectable()
export class AppService {
	getHello(): { message: string } {
		return { message: "Hello world" };
	}

	compute({ firstOperand, secondOperand, op }: ComputeDto): number {
		switch (op) {
			case "add":
				return firstOperand + secondOperand;
			case "sub":
				return firstOperand - secondOperand;
			case "mul":
				return firstOperand * secondOperand;
			case "div":
				if (secondOperand === 0) throw new Error("Division by zero");
				return firstOperand / secondOperand;
			default: {
				const exhaustiveCheck: never = op;
				return exhaustiveCheck;
			}
		}
	}
}
