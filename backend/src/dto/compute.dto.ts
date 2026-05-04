import { IsIn, IsNumber } from "class-validator";
import { Type } from "class-transformer";

const operations = ["add", "sub", "mul", "div"] as const;
export type Operation = (typeof operations)[number];

export class ComputeDto {
	@Type(() => Number)
	@IsNumber()
	firstOperand!: number;

	@Type(() => Number)
	@IsNumber()
	secondOperand!: number;

	@IsIn(operations)
	op!: Operation;
}
