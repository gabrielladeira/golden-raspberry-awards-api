import { Server } from 'http';

import { INestApplication } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';

import { AppModule } from '../src/app.module';

describe('Movies', () => {
  let app: INestApplication<Server>;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();

    // import csv when app start
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('GET /movies/producers-win-intervals', () => {
    it('should return the producers with the shortest and longest interval between consecutive awards', async () => {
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
