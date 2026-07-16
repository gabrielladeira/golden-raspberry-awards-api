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

/**
 * @param movies: Consider an array of movies sorted by year
 * */
export function calculateMinMaxProducerAwardsIntervals(
  movies: Movie[],
): MinMaxProducerAwardsInterval {
  const producersWinnersToYears = mapProducerWinnersToYears(movies);

  const producersAwardsIntervals = mapProducersIntervals(producersWinnersToYears);

  if (producersAwardsIntervals.length === 0) {
    return { min: [], max: [] };
  }

  return minAndMax(producersAwardsIntervals);
}

function mapProducerWinnersToYears(movies: Movie[]): Map<string, Set<number>> {
  const producersWinnersToYears = new Map<string, Set<number>>();
  movies.forEach((movie) => {
    if (movie.winner) {
      parseProducers(movie.producers).forEach((producer) => {
        const years = producersWinnersToYears.get(producer) ?? new Set<number>();
        years.add(movie.year);
        producersWinnersToYears.set(producer, years);
      });
    }
  });

  return producersWinnersToYears;
}

function mapProducersIntervals(
  producersWinnersToYears: Map<string, Set<number>>,
): ProducerAwardsInterval[] {
  const intervals = Array.from(producersWinnersToYears.entries()).flatMap(
    ([producer, yearsSet]) => {
      const years = [...yearsSet];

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

function minAndMax(
  producersAwardsIntervals: ProducerAwardsInterval[],
): MinMaxProducerAwardsInterval {
  return producersAwardsIntervals.reduce(
    (minMax, producerInterval) => {
      const { interval } = producerInterval;

      if (minMax.min.length === 0 || interval < minMax.min[0].interval) {
        minMax.min = [producerInterval];
      } else if (interval === minMax.min[0].interval) {
        minMax.min.push(producerInterval);
      }

      if (minMax.max.length === 0 || interval > minMax.max[0].interval) {
        minMax.max = [producerInterval];
      } else if (interval === minMax.max[0].interval) {
        minMax.max.push(producerInterval);
      }

      return minMax;
    },
    { min: [], max: [] } as MinMaxProducerAwardsInterval,
  );
}
