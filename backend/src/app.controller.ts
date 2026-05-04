import {
	Body,
	Controller,
	Get,
	Post,
	BadRequestException,
} from "@nestjs/common";
import { z } from "zod";
import { AppService } from "./app.service";
import { ComputeDto } from "./dto/compute.dto";
import { HelloDto } from "./dto/hello.dto";
import { ZodValidationPipe } from "./common/pipes/zod-validation.pipe";

const helloSchema = z.object({
	name: z.string().min(1),
});

type HelloSchema = z.infer<typeof helloSchema>;

@Controller()
export class AppController {
	constructor(private readonly appService: AppService) {}

	@Get("/hello")
	getHello() {
		return this.appService.getHello();
	}

	@Post("/hello")
	createHello(@Body() body: HelloDto) {
		return { message: `Hello ${body.name}` };
	}

	@Post("/hello-zod")
	createHelloZod(
		@Body(new ZodValidationPipe<HelloSchema>(helloSchema)) body: HelloSchema,
	) {
		return { message: `Hello ${body.name}` };
	}

	@Post("/calc/compute")
	compute(@Body() body: ComputeDto) {
		try {
			return { result: this.appService.compute(body) };
		} catch (error) {
			const message =
				error instanceof Error ? error.message : "Invalid operation";
			throw new BadRequestException(message);
		}
	}
}
