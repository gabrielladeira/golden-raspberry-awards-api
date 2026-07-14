import { randomUUID } from 'node:crypto';

import { Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';

import { CORRELATION_ID_HEADER } from '../constants/correlation-id.constant';

@Injectable()
export class CorrelationIdMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction): void {
    const incoming = req.headers[CORRELATION_ID_HEADER];
    const correlationId = (Array.isArray(incoming) ? incoming[0] : incoming) || randomUUID();

    req.headers[CORRELATION_ID_HEADER] = correlationId;
    res.setHeader('X-Correlation-Id', correlationId);

    next();
  }
}
