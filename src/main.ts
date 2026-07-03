import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import session from 'express-session';
import { SwaggerModule,DocumentBuilder } from '@nestjs/swagger';
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  //Permite que o frontend acesse a API
  app.enableCors({
    origin:'http://127.0.0.1:5500',
    Credentials: true
  });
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
  const config = new DocumentBuilder()
  .setTitle("API de Autentixação")
  .setDescription("Documento da API com login, JWT e rotas protegidas")
  .setVersion('1.0')
  .addBearerAuth()
  .build();

  const documemt = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs',app, documemt);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
