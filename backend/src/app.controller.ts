import { Body, Controller, Post, BadRequestException } from "@nestjs/common";
import {
	ApiBadRequestResponse,
	ApiBody,
	ApiOkResponse,
	ApiOperation,
	ApiTags,
} from "@nestjs/swagger";
import { AppService } from "./app.service";
import { ComputeDto } from "./dto/compute.dto";
import {
	DivisionByZeroError,
	InvalidNumberError,
	UnknownError,
} from "./common/exceptions/calculator.exceptions";

@Controller()
@ApiTags("Calculator")
export class AppController {
	constructor(private readonly appService: AppService) {}

	private validateOperands(dto: ComputeDto): void {
		if (!Number.isFinite(dto.firstOperand)) {
			throw new InvalidNumberError("firstOperand");
		}
		if (!Number.isFinite(dto.secondOperand)) {
			throw new InvalidNumberError("secondOperand");
		}
	}

	@Post("/calc/add")
	@ApiOperation({ summary: "Add two numbers" })
	@ApiBody({
		type: ComputeDto,
		examples: {
			valid: {
				summary: "Valid request",
				value: { firstOperand: 1, secondOperand: 2 },
			},
		},
	})
	@ApiOkResponse({
		description: "Result of addition",
		schema: { example: { result: 3 } },
	})
	@ApiBadRequestResponse({
		description: "Validation error",
		content: {
			"application/json": {
				examples: {
					invalidNumber: {
						summary: "Edge case: invalid number",
						value: {
							message: "Invalid number provided for firstOperand",
							error: "Bad Request",
							statusCode: 400,
						},
					},
				},
			},
		},
	})
	async add(@Body() body: ComputeDto) {
		try {
			this.validateOperands(body);
			const result = await this.appService.add(body);
			return { result };
		} catch (error) {
			if (
				error instanceof InvalidNumberError ||
				error instanceof DivisionByZeroError
			) {
				throw new BadRequestException(error.message);
			}
			throw new BadRequestException(new UnknownError().message);
		}
	}

	@Post("/calc/sub")
	@ApiOperation({ summary: "Subtract two numbers" })
	@ApiBody({
		type: ComputeDto,
		examples: {
			valid: {
				summary: "Valid request",
				value: { firstOperand: 5, secondOperand: 3 },
			},
		},
	})
	@ApiOkResponse({
		description: "Result of subtraction",
		schema: { example: { result: 2 } },
	})
	@ApiBadRequestResponse({
		description: "Validation error",
		content: {
			"application/json": {
				examples: {
					invalidNumber: {
						summary: "Edge case: invalid number",
						value: {
							message: "Invalid number provided for secondOperand",
							error: "Bad Request",
							statusCode: 400,
						},
					},
				},
			},
		},
	})
	async subtract(@Body() body: ComputeDto) {
		try {
			this.validateOperands(body);
			const result = await this.appService.subtract(body);
			return { result };
		} catch (error) {
			if (
				error instanceof InvalidNumberError ||
				error instanceof DivisionByZeroError
			) {
				throw new BadRequestException(error.message);
			}
			throw new BadRequestException(new UnknownError().message);
		}
	}

	@Post("/calc/mul")
	@ApiOperation({ summary: "Multiply two numbers" })
	@ApiBody({
		type: ComputeDto,
		examples: {
			valid: {
				summary: "Valid request",
				value: { firstOperand: 4, secondOperand: 2 },
			},
		},
	})
	@ApiOkResponse({
		description: "Result of multiplication",
		schema: { example: { result: 8 } },
	})
	@ApiBadRequestResponse({
		description: "Validation error",
		content: {
			"application/json": {
				examples: {
					invalidNumber: {
						summary: "Edge case: invalid number",
						value: {
							message: "Invalid number provided for firstOperand",
							error: "Bad Request",
							statusCode: 400,
						},
					},
				},
			},
		},
	})
	async multiply(@Body() body: ComputeDto) {
		try {
			this.validateOperands(body);
			const result = await this.appService.multiply(body);
			return { result };
		} catch (error) {
			if (
				error instanceof InvalidNumberError ||
				error instanceof DivisionByZeroError
			) {
				throw new BadRequestException(error.message);
			}
			throw new BadRequestException(new UnknownError().message);
		}
	}

	@Post("/calc/div")
	@ApiOperation({ summary: "Divide two numbers" })
	@ApiBody({
		type: ComputeDto,
		examples: {
			valid: {
				summary: "Valid request",
				value: { firstOperand: 10, secondOperand: 2 },
			},
		},
	})
	@ApiOkResponse({
		description: "Result of division",
		schema: { example: { result: 5 } },
	})
	@ApiBadRequestResponse({
		description: "Validation or domain error",
		content: {
			"application/json": {
				examples: {
					divisionByZero: {
						summary: "Edge case: division by zero",
						value: {
							message: "Division by zero is not allowed",
							error: "Bad Request",
							statusCode: 400,
						},
					},
					invalidNumber: {
						summary: "Edge case: invalid number",
						value: {
							message: "Invalid number provided for secondOperand",
							error: "Bad Request",
							statusCode: 400,
						},
					},
				},
			},
		},
	})
	async divide(@Body() body: ComputeDto) {
		try {
			this.validateOperands(body);
			const result = await this.appService.divide(body);
			return { result };
		} catch (error) {
			if (
				error instanceof InvalidNumberError ||
				error instanceof DivisionByZeroError
			) {
				throw new BadRequestException(error.message);
			}
			throw new BadRequestException(new UnknownError().message);
		}
	}
}
