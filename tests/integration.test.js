const request = require('supertest');
const app = require('../app');
const jwt = require('jsonwebtoken');

const token = jwt.sign({ id: 'user123' }, 'secret');

describe('API Integration Tests', () => {
  // 🔐 Authentifié : GET /posts
  it('GET /posts with valid token should return posts', async () => {
    const res = await request(app)
      .get('/posts')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  // 🔐 Authentifié : POST /posts
  it('POST /posts with valid data should create post', async () => {
    const res = await request(app)
      .post('/posts')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Test', content: 'Contenu' });

    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe('Test');
    expect(res.body.content).toBe('Contenu');
  });

  // ❌ Non authentifié : GET /posts
  it('GET /posts without token should fail', async () => {
    const res = await request(app).get('/posts');
    expect(res.statusCode).toBe(401);
    expect(res.body.error).toBe('Token missing');
  });

  // ❌ Authentifié mais données invalides : POST /posts
  it('POST /posts with missing title should fail', async () => {
    const res = await request(app)
      .post('/posts')
      .set('Authorization', `Bearer ${token}`)
      .send({ content: 'Contenu' });

    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBe('Title is required');
  });

  // ❌ Token invalide : GET /posts
  it('GET /posts with invalid token should fail', async () => {
    const res = await request(app)
      .get('/posts')
      .set('Authorization', 'Bearer invalidtoken');

    expect(res.statusCode).toBe(403);
    expect(res.body.error).toBe('Invalid token');
  });

  // ✅ Sans auth : GET /users
  it('GET /users should return users without auth', async () => {
    const res = await request(app).get('/users');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});
