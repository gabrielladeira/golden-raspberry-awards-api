import { Module } from '@nestjs/common';

import { MoviesModule } from '../movies/movies.module';

import { CsvMoviesImporter } from './application/csv-movies-importer';

@Module({
  imports: [MoviesModule],
  providers: [CsvMoviesImporter],
})
export class MoviesImportModule {}
