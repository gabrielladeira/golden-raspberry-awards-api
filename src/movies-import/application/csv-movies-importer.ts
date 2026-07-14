import { existsSync, readFileSync } from 'fs';
import { join } from 'path';

import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { parse } from 'csv-parse/sync';

import { Movie } from '../../movies/domain/movie';
import { MovieRepository } from '../../movies/domain/movie.repository';

interface RawMovieRow {
  year: string;
  title: string;
  studios: string;
  producers: string;
  winner: string;
}

@Injectable()
export class CsvMoviesImporter implements OnApplicationBootstrap {
  private readonly logger = new Logger(CsvMoviesImporter.name);

  constructor(private readonly movieRepository: MovieRepository) {}

  async onApplicationBootstrap(): Promise<void> {
    const hasMovies = await this.movieRepository.any();
    if (hasMovies) {
      this.logger.log('Repository already populated, skipping import.');
      return;
    }

    const csvPath = this.resolveCsvPath();

    if (!existsSync(csvPath)) {
      this.logger.error(`CSV file not found - csvPath: ${csvPath}`);
      return;
    }

    let rows: RawMovieRow[];
    try {
      rows = this.extract(csvPath);
    } catch (error) {
      this.logger.error(`Failed to read/parse CSV file - csvPath: ${csvPath}`, error);
      return;
    }

    const { movies, skipped } = this.transform(rows);

    await this.load(movies);

    this.logger.log(`Csv completed imported: success: ${movies.length}, fail: ${skipped}`);
  }

  private resolveCsvPath(): string {
    const configuredPath = process.env.MOVIELIST_CSV_PATH;
    return configuredPath ?? join(process.cwd(), 'resources', 'movielist.csv');
  }

  private extract(csvPath: string): RawMovieRow[] {
    const content = readFileSync(csvPath, 'utf-8');
    return parse(content, {
      delimiter: ';',
      columns: true,
      trim: true,
      skip_empty_lines: true,
    });
  }

  private transform(rows: RawMovieRow[]): { movies: Movie[]; skipped: number } {
    const movies: Movie[] = [];
    let skipped = 0;

    for (const [index, row] of rows.entries()) {
      const year = Number(row.year);
      const title = row.title?.trim();

      if (!Number.isInteger(year) || !title) {
        this.logger.warn(`Skipping movie - line: ${index + 2}, data: ${JSON.stringify(row)}`);
        skipped += 1;
        continue;
      }

      movies.push({
        year,
        title,
        studios: row.studios?.trim() ?? '',
        producers: row.producers?.trim() ?? '',
        winner: (row.winner ?? '').trim().toLowerCase() === 'yes',
      });
    }

    return { movies, skipped };
  }

  private async load(movies: Movie[]) {
    return this.movieRepository.insertMany(movies);
  }
}
