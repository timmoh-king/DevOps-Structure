const request = require("supertest");
const app = require("./server");

describe("GET /", () => {
  test("should return Hello from port 5005!", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("Hello from port 5005!");
  });
});