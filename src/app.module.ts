import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';

import { CorrelationIdMiddleware } from './common/middlewares/correlation-id.middleware';
import { LoggerMiddleware } from './common/middlewares/logger.middleware';
import { MoviesModule } from './movies/movies.module';
import { MoviesImportModule } from './movies-import/movies-import.module';
import { DatabaseModule } from './shared/database/database.module';
import { HealthModule } from './shared/health/health.module';

@Module({
  imports: [DatabaseModule, MoviesModule, MoviesImportModule, HealthModule],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer): void {
    consumer.apply(CorrelationIdMiddleware, LoggerMiddleware).forRoutes('*');
  }
}
