import { Movie } from './movie';

export interface MovieFilter {
  winner?: boolean;
}

export abstract class MovieRepository {
  abstract any(): Promise<boolean>;
  abstract findAll(filter?: MovieFilter): Promise<Movie[]>;
  abstract insertMany(movies: Movie[]): Promise<void>;
}
