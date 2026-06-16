import path from 'node:path';
import { config } from 'dotenv';
import 'reflect-metadata';
import { Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import cookieParser from 'cookie-parser';
import { AppModule } from './app.module';

const envFile = process.env.NODE_ENV === 'production' ? '.env.production' : '.env.development';

config({
  path: path.resolve(process.cwd(), 'env', envFile),
});

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);
  app.enableShutdownHooks();

  app.use(cookieParser());

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  const devOrigins = [
    'http://localhost:3000',
    'http://127.0.0.1:3000',
    'http://localhost:3001',
    'http://localhost:5173',
    'http://localhost:8080',
  ];
  const productionOrigins = process.env.CORS_ORIGINS
    ? process.env.CORS_ORIGINS.split(',').map((o) => o.trim()).filter(Boolean)
    : [];

  if (process.env.NODE_ENV === 'production' && productionOrigins.length === 0) {
    logger.warn('CORS_ORIGINS is unset; browser cross-origin requests will be rejected.');
  }

  app.enableCors({
    origin: process.env.NODE_ENV === 'production' ? productionOrigins : devOrigins,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  });

  const port = Number(process.env.PORT) || 4000;
  await app.listen(port, '0.0.0.0');

  logger.log(`API listening on http://localhost:${String(port)}`);
}

void bootstrap();
