import { Movie } from './movie';
import { parseProducers } from './producer-parser';

export interface ProducerAwardsInterval {
  producer: string;
  interval: number;
  previousWin: number;
  followingWin: number;
}

export interface MinMaxProducerAwardsInterval {
  min: ProducerAwardsInterval[];
  max: ProducerAwardsInterval[];
}

export function calculateMinMaxProducersAwardsIntervals(
  movies: Movie[],
): MinMaxProducerAwardsInterval {
  const producersWinnersToYears = mapProducerWinnersToYears(movies);

  const producersAwardsIntervals = mapProducersIntervals(producersWinnersToYears);

  if (producersAwardsIntervals.length === 0) {
    return { min: [], max: [] };
  }

  const minInterval = Math.min(...producersAwardsIntervals.map((p) => p.interval));
  const maxInterval = Math.max(...producersAwardsIntervals.map((p) => p.interval));

  return {
    min: producersAwardsIntervals.filter((p) => p.interval === minInterval),
    max: producersAwardsIntervals.filter((p) => p.interval === maxInterval),
  };
}

function mapProducerWinnersToYears(movies: Movie[]): Map<string, Set<number>> {
  const producersWinnersToYears = movies
    .filter((movie) => movie.winner)
    .reduce((map, movie) => {
      parseProducers(movie.producers).forEach((producer) => {
        const years = map.get(producer) ?? new Set<number>();
        years.add(movie.year);
        map.set(producer, years);
      });

      return map;
    }, new Map<string, Set<number>>());

  return producersWinnersToYears;
}

function mapProducersIntervals(
  producersWinnersToYears: Map<string, Set<number>>,
): ProducerAwardsInterval[] {
  const intervals = Array.from(producersWinnersToYears.entries()).flatMap(
    ([producer, yearsSet]) => {
      const years = [...yearsSet].sort((a, b) => a - b);

      return years.slice(1).map((followingWin, index) => ({
        producer,
        interval: followingWin - years[index],
        previousWin: years[index],
        followingWin,
      }));
    },
  );

  return intervals;
}
