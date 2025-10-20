const axios = require("axios");
const { expect, test } = require("@jest/globals");

const BASE_URL = "https://jsonplaceholder.typicode.com";


test("GET /todos/1 повертає коректний об’єкт", async () => {
  const todoId = 1;
  const response = await axios.get(`${BASE_URL}/todos/${todoId}`);

  console.log("🔹 Response data (GET /todos/1):", response.data);

  expect(response.status).toBe(200);
  expect(response.data).toMatchObject({
    id: todoId,
    userId: expect.any(Number),
    title: expect.any(String),
  });
});


test("GET /posts повертає масив постів", async () => {
  const response = await axios.get(`${BASE_URL}/posts`);

  console.log("🔹 Response data (GET /posts):", response.data.slice(0, 2));

  expect(response.status).toBe(200);
  expect(Array.isArray(response.data)).toBe(true);
});

test("POST /posts створює новий пост", async () => {
  const newPost = {
    title: "QA Automation Test",
    body: "This is a test post via axios",
    userId: 1,
  };

  const response = await axios.post(`${BASE_URL}/posts`, newPost);

  console.log("🔹 Response data (POST /posts):", response.data);

  expect(response.status).toBe(201);
  expect(response.data).toMatchObject(newPost);
});

test("GET /users повертає список користувачів", async () => {
  const response = await axios.get(`${BASE_URL}/users`);

  console.log("🔹 Response data (GET /users):", response.data.slice(0, 1));

  expect(response.status).toBe(200);
  expect(Array.isArray(response.data)).toBe(true);
});

test("POST /comments створює новий коментар", async () => {
  const newComment = {
    postId: 1,
    name: "QA Test Comment",
    email: "test@example.com",
    body: "This is a test comment.",
  };

  const response = await axios.post(`${BASE_URL}/comments`, newComment);

  console.log("🔹 Response data (POST /comments):", response.data);

  expect(response.status).toBe(201);
  expect(response.data).toMatchObject(newComment);
});