import { ApiProperty } from '@nestjs/swagger';

class ProducerIntervalDto {
  @ApiProperty({ title: 'Producer Name', example: 'Producer 1' })
  producer!: string;

  @ApiProperty({ title: 'Interval between wins', example: 1 })
  interval!: number;

  @ApiProperty({ title: 'Previous year win', example: 2008 })
  previousWin!: number;

  @ApiProperty({ title: 'Next year win', example: 2009 })
  followingWin!: number;
}

export class ProducersIntervalsResponseDto {
  @ApiProperty({ title: 'Minimal interval', type: [ProducerIntervalDto] })
  min!: ProducerIntervalDto[];

  @ApiProperty({ title: 'Maximum interval', type: [ProducerIntervalDto] })
  max!: ProducerIntervalDto[];
}
