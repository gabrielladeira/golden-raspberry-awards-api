import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiTags } from '@nestjs/swagger';

import { CalculateProducerAwardsIntervalsUseCase } from '../application/calculate-producer-awards-intervals.use-case';

import { ProducersIntervalsResponseDto } from './dto/producers-intervals-response.dto';

@ApiTags('movies')
@Controller('movies')
export class MoviesController {
  constructor(
    private readonly calculateProducerAwardsIntervalsUseCase: CalculateProducerAwardsIntervalsUseCase,
  ) {}

  @Get('/producers-win-intervals')
  @ApiOkResponse({ type: ProducersIntervalsResponseDto })
  getMaxMinWinIntervalForProducers() {
    return this.calculateProducerAwardsIntervalsUseCase.execute();
  }
}
