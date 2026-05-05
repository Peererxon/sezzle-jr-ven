import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { Transport } from "@nestjs/microservices";
import { MicroserviceModule } from "./microservice.module";

async function bootstrap() {
	const app = await NestFactory.createMicroservice(MicroserviceModule, {
		transport: Transport.TCP,
		options: {
			host: process.env.CALCULATOR_TCP_HOST ?? "0.0.0.0",
			port: Number(process.env.CALCULATOR_TCP_PORT ?? 8877),
		},
	});

	await app.listen();
}

bootstrap();
