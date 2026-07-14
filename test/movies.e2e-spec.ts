import { Server } from 'http';
import { join } from 'path';

import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';

import { AppModule } from '../src/app.module';

describe('Movies (e2e)', () => {
  let app: INestApplication<Server>;

  beforeAll(async () => {
    process.env.MOVIELIST_CSV_PATH = join(__dirname, 'fixtures', 'movielist.csv');

    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }),
    );

    // import csv when app start
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('GET /movies/producers-win-intervals', () => {
    it('retorna o produtor com menor e maior intervalo entre prêmios consecutivos', async () => {
      const response = await request(app.getHttpServer())
        .get('/movies/producers-win-intervals')
        .expect(200);

      expect(response.body).toEqual({
        min: [
          {
            producer: 'Joel Silver',
            interval: 1,
            previousWin: 1990,
            followingWin: 1991,
          },
        ],
        max: [
          {
            producer: 'Matthew Vaughn',
            interval: 13,
            previousWin: 2002,
            followingWin: 2015,
          },
        ],
      });
    });
  });
});
