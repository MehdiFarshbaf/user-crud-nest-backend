import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true, // خطا بده اگر فیلد اضافی بود
      transform: true, // برای کار کردن validator لازمه
    }),
  );

  // Swagger setup
  const config = new DocumentBuilder()
    .setTitle('پروژه مدیریت کاربران')
    .setDescription('یک API ساده و کامل برای CRUD کاربران با NestJS + MongoDB')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(process.env.PORT ?? 3000);
  console.log('Swagger در دسترس است: http://localhost:3000/api');
}

bootstrap();
