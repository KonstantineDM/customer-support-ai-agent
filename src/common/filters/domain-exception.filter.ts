import { ArgumentsHost, Catch, ExceptionFilter, Logger } from '@nestjs/common';
import { BaseDomainException } from '@shared/exceptions/base-domain.exception';
import { Request, Response } from 'express';

@Catch(BaseDomainException)
export class DomainExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(DomainExceptionFilter.name);

  catch(exception: BaseDomainException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    const status = exception.getStatus();

    const error = {
      status_code: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      api_error_code: exception.getCode(),
      message: exception.message,
    };

    this.logger.error(JSON.stringify({ error, exception, body: request.body }));

    response.status(status).json({
      data: exception.getData(),
      error: error,
    });
  }
}
