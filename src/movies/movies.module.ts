import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { MovieRepository } from './domain/movie.repository';
import { MovieEntity } from './infrastructure/movie.entity';
import { TypeormMovieRepository } from './infrastructure/typeorm-movie.repository';

@Module({
  imports: [TypeOrmModule.forFeature([MovieEntity])],
  controllers: [],
  providers: [{ provide: MovieRepository, useClass: TypeormMovieRepository }],
  exports: [MovieRepository],
})
export class MoviesModule {}
