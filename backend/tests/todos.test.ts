import request from 'supertest';
import express from 'express';
import bodyParser from 'body-parser';

import todosRoutesFactory from '../src/routes/todos';

describe('Todos routes (smoke)', () => {
  let app: express.Express;

  beforeAll(() => {
    app = express();
    app.use(bodyParser.json());
    const prismaMock = {
      todo: {
        findMany: jest.fn().mockResolvedValue([]),
      },
    } as any;
    app.use('/api/todos', todosRoutesFactory(prismaMock));
  });

  test('GET / returns 200 or 401 depending on auth middleware', async () => {
    const res = await request(app).get('/api/todos');
    expect([200, 401]).toContain(res.status);
  });
});
