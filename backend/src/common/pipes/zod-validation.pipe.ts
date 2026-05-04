import { BadRequestException, PipeTransform } from "@nestjs/common";
import type { ZodSchema } from "zod";

export class ZodValidationPipe<T> implements PipeTransform<unknown, T> {
	constructor(private readonly schema: ZodSchema<T>) {}

	transform(value: unknown): T {
		const result = this.schema.safeParse(value);
		if (result.success) return result.data;

		const message = result.error.issues
			.map((issue) => `${issue.path.join(".")}: ${issue.message}`)
			.join("; ");
		throw new BadRequestException(message || "Invalid payload");
	}
}
