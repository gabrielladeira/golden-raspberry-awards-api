import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

import { CORRELATION_ID_HEADER } from '../constants/correlation-id.constant';

@Catch()
export class ExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(ExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const isHttpException = exception instanceof HttpException;
    const statusCode = isHttpException ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;
    const message = isHttpException ? exception.getResponse() : 'Unknown internal error';
    const rawCorrelationId = request.headers[CORRELATION_ID_HEADER];
    const correlationId = Array.isArray(rawCorrelationId)
      ? rawCorrelationId.join(',')
      : (rawCorrelationId ?? 'unknown');
    const errorInfo = exception instanceof Error ? exception.stack : 'unknown error';

    if (!isHttpException) {
      const messageInfo = typeof message === 'string' ? message : JSON.stringify(message);

      this.logger.error(
        `An exception occurs - correlationId=${correlationId}, message=${messageInfo}, errorInfo=${errorInfo}`,
      );
    }

    response.status(statusCode).json({
      statusCode,
      path: request.url,
      timestamp: new Date().toISOString(),
      correlationId,
      message,
    });
  }
}
