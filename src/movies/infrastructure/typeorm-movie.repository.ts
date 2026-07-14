import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Movie } from '../domain/movie';
import { MovieRepository } from '../domain/movie.repository';

import { MovieEntity } from './movie.entity';
import { MovieMapper } from './movie.mapper';

@Injectable()
export class TypeormMovieRepository implements MovieRepository {
  constructor(
    @InjectRepository(MovieEntity)
    private readonly repository: Repository<MovieEntity>,
  ) {}

  any(): Promise<boolean> {
    return this.repository.exists();
  }

  async insertMany(movies: Movie[]): Promise<void> {
    if (movies.length === 0) {
      return;
    }

    const values = movies.map((movie) => MovieMapper.toEntity(movie));
    await this.repository.createQueryBuilder().insert().into(MovieEntity).values(values).execute();
  }
}
