import { Injectable } from '@nestjs/common';

import {
  calculateMinMaxProducerAwardsIntervals,
  MinMaxProducerAwardsInterval,
} from '../domain/min-max-producer-awards-interval';
import { MovieRepository } from '../domain/movie.repository';

@Injectable()
export class CalculateProducerAwardsIntervalsUseCase {
  constructor(private readonly movieRepository: MovieRepository) {}

  async execute(): Promise<MinMaxProducerAwardsInterval> {
    const winners = await this.movieRepository.findAll({ winner: true });
    return calculateMinMaxProducerAwardsIntervals(winners);
  }
}
