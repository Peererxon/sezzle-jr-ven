import { Module } from "@nestjs/common";
import { ClientsModule, Transport } from "@nestjs/microservices";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";

@Module({
	imports: [
		ClientsModule.register([
			{
				name: "CALCULATOR_SERVICE",
				transport: Transport.TCP,
				options: {
					host: process.env.CALCULATOR_TCP_HOST ?? "localhost",
					port: Number(process.env.CALCULATOR_TCP_PORT ?? 8877),
				},
			},
		]),
	],
	controllers: [AppController],
	providers: [AppService],
})
export class AppModule {}
