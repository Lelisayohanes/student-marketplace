import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Enable global data validation and sanitization
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Strips away any properties not explicitly defined in the DTO
      forbidNonWhitelisted: true, // Throws an error if a client tries to send extra, unapproved fields
      transform: true, // Automatically transforms payloads to match DTO object types
    }),
  );
  await app.listen(3000);
}
bootstrap();
