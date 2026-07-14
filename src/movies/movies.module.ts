import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { CalculateProducerAwardsIntervalsUseCase } from './application/calculate-producer-awards-intervals.use-case';
import { MovieRepository } from './domain/movie.repository';
import { MovieEntity } from './infrastructure/movie.entity';
import { TypeormMovieRepository } from './infrastructure/typeorm-movie.repository';
import { MoviesController } from './presentation/movies.controller';

@Module({
  imports: [TypeOrmModule.forFeature([MovieEntity])],
  controllers: [MoviesController],
  providers: [
    CalculateProducerAwardsIntervalsUseCase,
    { provide: MovieRepository, useClass: TypeormMovieRepository },
  ],
  exports: [MovieRepository],
})
export class MoviesModule {}
