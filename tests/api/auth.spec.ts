import { test, expect } from '@playwright/test';
import { LoginResponseSchema } from '../../src/api/schemas';

// Public test credentials documented at https://dummyjson.com/docs/auth
const credentials = { username: 'emilys', password: 'emilyspass' };

test.describe('Auth API', () => {
  test('login returns tokens; token gives access to /auth/me @smoke', async ({ request }) => {
    const loginRes = await request.post('/auth/login', { data: credentials });
    expect(loginRes.status()).toBe(200);
    const { accessToken, username } = LoginResponseSchema.parse(await loginRes.json());
    expect(username).toBe(credentials.username);

    const meRes = await request.get('/auth/me', {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    expect(meRes.status()).toBe(200);
    expect((await meRes.json()).username).toBe(credentials.username);
  });

  test('login with wrong password is rejected', async ({ request }) => {
    const res = await request.post('/auth/login', {
      data: { ...credentials, password: 'wrong-password' },
    });
    expect(res.status()).toBe(400);
    expect((await res.json()).message).toMatch(/invalid credentials/i);
  });

  test('/auth/me without token is unauthorized', async ({ request }) => {
    const res = await request.get('/auth/me');
    expect(res.status()).toBe(401);
  });
});
