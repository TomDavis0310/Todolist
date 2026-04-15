import request from 'supertest';
import express from 'express';
import bodyParser from 'body-parser';

import authRoutesFactory from '../src/routes/auth';

describe('Auth routes (smoke)', () => {
  let app: express.Express;

  beforeAll(() => {
    app = express();
    app.use(bodyParser.json());
    // provide a minimal prisma mock to avoid DB calls
    const prismaMock = {
      user: {
        findUnique: jest.fn().mockResolvedValue(null),
        create: jest.fn().mockResolvedValue({ id: '1', username: 'u', password: 'h' }),
      },
    } as any;
    app.use('/api/auth', authRoutesFactory(prismaMock));
  });

  test('register returns 400 for missing payload', async () => {
    const res = await request(app).post('/api/auth/register').send({});
    expect([400, 422]).toContain(res.status);
  });
});
