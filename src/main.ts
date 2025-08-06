import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

// Fonction s'exécutant à tous les démarrages de l'app, appelant AppModule.
async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  await app.listen(3000);
}

bootstrap();