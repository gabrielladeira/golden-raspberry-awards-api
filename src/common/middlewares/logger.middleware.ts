import { Injectable, Logger, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';

import { CORRELATION_ID_HEADER } from '../constants/correlation-id.constant';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  private readonly logger = new Logger('HTTP');

  use(req: Request, res: Response, next: NextFunction): void {
    const { method, originalUrl } = req;
    const correlationIdHeader = req.headers[CORRELATION_ID_HEADER];
    const correlationId = Array.isArray(correlationIdHeader)
      ? correlationIdHeader.join(',')
      : (correlationIdHeader ?? 'none');
    const startTime = Date.now();

    res.on('finish', () => {
      const { statusCode } = res;
      const durationMs = Date.now() - startTime;

      this.logger.log(
        `${method} ${originalUrl} ${statusCode} ${durationMs}ms - correlationId=${correlationId}`,
      );
    });

    next();
  }
}
