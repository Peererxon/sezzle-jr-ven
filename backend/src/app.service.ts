import { Inject, Injectable } from "@nestjs/common";
import type { ClientProxy } from "@nestjs/microservices";
import { lastValueFrom, retry, timeout } from "rxjs";
import type { ComputeDto } from "./dto/compute.dto";
import { DivisionByZeroError } from "./common/exceptions/calculator.exceptions";

const CALCULATOR_SERVICE = "CALCULATOR_SERVICE";
const REQUEST_TIMEOUT_MS = 2000;
const REQUEST_RETRIES = 2;

@Injectable()
export class AppService {
	constructor(
		@Inject(CALCULATOR_SERVICE) private readonly calculatorClient: ClientProxy,
	) {}

	add(payload: ComputeDto): Promise<number> {
		return this.sendCommand("add", payload);
	}

	subtract(payload: ComputeDto): Promise<number> {
		return this.sendCommand("sub", payload);
	}

	multiply(payload: ComputeDto): Promise<number> {
		return this.sendCommand("mul", payload);
	}

	divide(payload: ComputeDto): Promise<number> {
		return this.sendCommand("div", payload);
	}

	private async sendCommand(
		cmd: "add" | "sub" | "mul" | "div",
		payload: ComputeDto,
	): Promise<number> {
		try {
			const response$ = this.calculatorClient
				.send<number>({ cmd }, payload)
				.pipe(timeout(REQUEST_TIMEOUT_MS), retry(REQUEST_RETRIES));
			return await lastValueFrom(response$);
		} catch (error: any) {
			const message = typeof error?.message === "string" ? error.message : "";
			if (message.toLowerCase().includes("division by zero")) {
				throw new DivisionByZeroError();
			}
			throw error;
		}
	}
}
