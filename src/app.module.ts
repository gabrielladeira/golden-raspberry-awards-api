import { Module } from '@nestjs/common';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MoviesModule } from './movies/movies.module';
import { MoviesImportModule } from './movies-import/movies-import.module';
import { DatabaseModule } from './shared/database/database.module';

@Module({
  imports: [DatabaseModule, MoviesModule, MoviesImportModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
