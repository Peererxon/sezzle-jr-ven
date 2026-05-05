import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { AppModule } from "./app.module";

async function bootstrap() {
	const app = await NestFactory.create(AppModule);

	app.useGlobalPipes(
		new ValidationPipe({
			whitelist: true,
			transform: true,
			forbidNonWhitelisted: true,
		}),
	);

	const swaggerConfig = new DocumentBuilder()
		.setTitle("Calculator API")
		.setDescription("API for calculator operations and greetings")
		.setVersion("1.0.0")
		.build();
	const swaggerDocument = SwaggerModule.createDocument(app, swaggerConfig);
	SwaggerModule.setup("docs", app, swaggerDocument);

	const corsOrigin = (process.env.CORS_ORIGIN ?? "")
		.split(",")
		.map((value) => value.trim())
		.filter(Boolean);
	app.enableCors({ origin: corsOrigin.length ? corsOrigin : true });

	const port = Number(process.env.PORT ?? 3000);
	await app.listen(port, "0.0.0.0");
}

bootstrap();
