import { IsNumber } from "class-validator";
import { Type } from "class-transformer";
import { ApiProperty } from "@nestjs/swagger";

export class ComputeDto {
	@Type(() => Number)
	@IsNumber()
	@ApiProperty({ example: 12 })
	firstOperand!: number;

	@Type(() => Number)
	@IsNumber()
	@ApiProperty({ example: 3 })
	secondOperand!: number;
}
