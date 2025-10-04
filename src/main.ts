import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';


// create the nestjs server and activate cors with all origins whitelisted
async function bootstrap() {
    const app = await NestFactory.create(AppModule, {
      cors: {
        origin: "*",
        methods: "GET,PUT,POST",
      }
    });
  await app.listen(process.env.PORT ?? 25000, "0.0.0.0");
}
bootstrap();
