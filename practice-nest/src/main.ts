import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule); // wait for setup
  await app.listen(process.env.PORT ?? 3000); // wait for server to start
}
bootstrap();
