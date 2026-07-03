import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import session from 'express-session';
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  //Permite que o frontend acesse a API
  app.enableCors();
  //Ativa as validações dos DTOs
  app.useGlobalPipes(new ValidationPipe());

  app.use(
    session({
      secret: process.env.SESSION_SECRET!,
      resave: false,
      saveUninitialized: false,
      cookie:{
        maxAge: 1000 * 60 * 10
      }
    })
  )
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
