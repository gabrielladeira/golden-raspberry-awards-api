import { Movie } from '../domain/movie';

import { MovieEntity } from './movie.entity';

export class MovieMapper {
  static toDomain(entity: MovieEntity): Movie {
    return {
      id: entity.id,
      year: entity.year,
      title: entity.title,
      studios: entity.studios,
      producers: entity.producers,
      winner: entity.winner,
    };
  }

  static toEntity(movie: Movie): Partial<MovieEntity> {
    return {
      year: movie.year,
      title: movie.title,
      studios: movie.studios,
      producers: movie.producers,
      winner: movie.winner,
    };
  }
}
