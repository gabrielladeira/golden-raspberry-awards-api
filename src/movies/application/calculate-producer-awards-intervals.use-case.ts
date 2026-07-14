import { Injectable } from '@nestjs/common';

import {
  calculateMinMaxProducersAwardsIntervals,
  MinMaxProducerAwardsInterval,
} from '../domain/min-max-procucer-awards-interval';
import { MovieRepository } from '../domain/movie.repository';

@Injectable()
export class CalculateProducerAwardsIntervalsUseCase {
  constructor(private readonly movieRepository: MovieRepository) {}

  async execute(): Promise<MinMaxProducerAwardsInterval> {
    const winners = await this.movieRepository.findAll({ winner: true });
    return calculateMinMaxProducersAwardsIntervals(winners);
  }
}
