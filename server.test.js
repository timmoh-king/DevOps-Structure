const request = require('supertest');
const app = require('./server');

describe('GET /', () => {
  it('should return Hello from port 5005!', async () => {
    const response = await request(app).get('/');
    expect(response.status).toBe(200);
    expect(response.text).toBe('Hello from port 5005!');
  });
});