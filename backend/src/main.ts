import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors(); //CORS enable needed because frontend running on port 3001 and tries to fetch data from backend which runs in port 3000
  await app.listen(process.env.PORT ?? 3000);

}
bootstrap();
