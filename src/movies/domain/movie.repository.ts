import { Movie } from './movie';

export interface MovieFilter {
  winner?: boolean;
}

export abstract class MovieRepository {
  abstract any(): Promise<boolean>;
  abstract insertMany(movies: Movie[]): Promise<void>;
}
