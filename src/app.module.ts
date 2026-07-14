import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CorrelationIdMiddleware } from './common/middlewares/correlation-id.middleware';
import { MoviesModule } from './movies/movies.module';
import { MoviesImportModule } from './movies-import/movies-import.module';
import { DatabaseModule } from './shared/database/database.module';

@Module({
  imports: [DatabaseModule, MoviesModule, MoviesImportModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer): void {
    consumer.apply(CorrelationIdMiddleware).forRoutes('*');
  }
}
