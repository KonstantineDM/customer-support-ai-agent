import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DomainExceptionFilter } from '@common/filters/domain-exception.filter';

async function bootstrap() {
  const logger = new Logger('Main');

  const app = await NestFactory.create(AppModule);

  app.useGlobalFilters(new DomainExceptionFilter());

  const PORT = process.env.PORT || 3000;

  await app.listen(PORT);
  logger.verbose(`Application listening on port ${PORT}`);
}
bootstrap();
