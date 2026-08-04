import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import request from "supertest";
import {
  afterAll,
  beforeAll,
  describe,
  expect,
  it,
} from "vitest";
import app from "../src/app.js";
import connectDB from "../src/config/db.js";
import Book from "../src/models/Book.js";
import Language from "../src/models/Language.js";
import Resource from "../src/models/Resource.js";
import { seedDatabase } from "../src/seedData.js";

const adminCredentials = {
  email: "test-admin@codeshelf.am",
  password: "Testing123!",
};

let mongoServer;
let token;
let languageId;
let bookId;

beforeAll(async () => {
  process.env.NODE_ENV = "test";
  process.env.JWT_SECRET = "test-jwt-secret-with-more-than-thirty-two-characters";
  mongoServer = await MongoMemoryServer.create({
    instance: {
      dbName: "academy-library-test",
      launchTimeout: 60000,
    },
  });
  await connectDB(mongoServer.getUri());
  await seedDatabase({
    adminEmail: adminCredentials.email,
    adminPassword: adminCredentials.password,
  });

  const [language, book] = await Promise.all([
    Language.findOne({ name: "JavaScript" }),
    Book.findOne({ title: "Eloquent JavaScript" }),
  ]);
  languageId = language._id.toString();
  bookId = book._id.toString();

  const login = await request(app).post("/api/auth/login").send(adminCredentials);
  token = login.body.token;
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer?.stop();
});

describe("CodeShelf API", () => {
  it("reports a healthy service", async () => {
    const response = await request(app).get("/api/health");
    expect(response.status).toBe(200);
    expect(response.body.status).toBe("ok");
  });

  it("returns paginated public content and populated relations", async () => {
    const [books, teachers, languages] = await Promise.all([
      request(app).get("/api/books"),
      request(app).get("/api/teachers"),
      request(app).get("/api/languages"),
    ]);

    expect(books.status).toBe(200);
    expect(books.body.items).toHaveLength(8);
    expect(books.body.items[0].language).toHaveProperty("name");
    expect(teachers.body.items).toHaveLength(4);
    expect(languages.body.items).toHaveLength(4);
    expect(languages.body.items[0]).toHaveProperty("booksCount");
  });

  it("returns detailed language and teacher pages with books", async () => {
    const language = await request(app).get(`/api/languages/${languageId}`);
    const teacherId = language.body.books[0].teacher._id;
    const teacher = await request(app).get(`/api/teachers/${teacherId}`);

    expect(language.status).toBe(200);
    expect(language.body.books.length).toBeGreaterThan(0);
    expect(teacher.status).toBe(200);
    expect(teacher.body.books.length).toBeGreaterThan(0);
  });

  it("searches across books, teachers and languages", async () => {
    const response = await request(app)
      .get("/api/search")
      .query({ q: "JavaScript" });

    expect(response.status).toBe(200);
    expect(response.body.books.length).toBeGreaterThan(0);
    expect(response.body.languages[0].name).toBe("JavaScript");
  });

  it("validates login and protects admin endpoints", async () => {
    const invalid = await request(app)
      .post("/api/auth/login")
      .send({ email: adminCredentials.email, password: "WrongPass123!" });
    const unauthorized = await request(app).post("/api/books").send({});
    const profile = await request(app)
      .get("/api/auth/me")
      .set("Authorization", `Bearer ${token}`);

    expect(invalid.status).toBe(401);
    expect(unauthorized.status).toBe(401);
    expect(profile.status).toBe(200);
    expect(profile.body.admin.email).toBe(adminCredentials.email);
  });

  it("validates and completes protected book CRUD", async () => {
    const invalid = await request(app)
      .post("/api/books")
      .set("Authorization", `Bearer ${token}`)
      .send({ title: "Incomplete" });
    expect(invalid.status).toBe(400);

    const created = await request(app)
      .post("/api/books")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "API Testing Handbook",
        author: "CodeShelf Team",
        shortDescription: "A practical test book created by the integration suite.",
        description: "This record verifies create, update and delete behavior.",
        language: languageId,
        level: "Միջին",
        chapters: ["Requests", "Assertions"],
      });
    expect(created.status).toBe(201);
    expect(created.body.language.name).toBe("JavaScript");

    const updated = await request(app)
      .put(`/api/books/${created.body._id}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ featured: true });
    expect(updated.status).toBe(200);
    expect(updated.body.featured).toBe(true);

    const deleted = await request(app)
      .delete(`/api/books/${created.body._id}`)
      .set("Authorization", `Bearer ${token}`);
    expect(deleted.status).toBe(200);
    expect(await Book.exists({ _id: created.body._id })).toBeNull();
  });

  it("accepts ratings and recalculates the aggregate", async () => {
    const response = await request(app)
      .post(`/api/books/${bookId}/rate`)
      .send({ value: 5 });

    expect(response.status).toBe(200);
    expect(response.body.rating).toBeGreaterThanOrEqual(1);
    expect(response.body.ratingsCount).toBe(6);
  });

  it("creates public comments and lets only admins remove them", async () => {
    const created = await request(app).post("/api/comments").send({
      bookId,
      author: "Test Reader",
      text: "Integration tests make this library trustworthy.",
    });
    expect(created.status).toBe(201);

    const listed = await request(app).get(`/api/comments/${bookId}`);
    expect(listed.body.items[0].author).toBe("Test Reader");

    const unauthorized = await request(app).delete(
      `/api/comments/${created.body._id}`,
    );
    expect(unauthorized.status).toBe(401);

    const deleted = await request(app)
      .delete(`/api/comments/${created.body._id}`)
      .set("Authorization", `Bearer ${token}`);
    expect(deleted.status).toBe(200);
  });

  it("prevents deleting a language that still owns books", async () => {
    const response = await request(app)
      .delete(`/api/languages/${languageId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(response.status).toBe(409);
  });

  it("normalizes an empty optional resource language and completes CRUD", async () => {
    const created = await request(app)
      .post("/api/resources")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Testing Resource",
        description: "A temporary resource without a specific language.",
        link: "https://example.com/testing-resource",
        type: "article",
        language: "",
      });

    expect(created.status).toBe(201);
    expect(created.body.language).toBeNull();

    const updated = await request(app)
      .put(`/api/resources/${created.body._id}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ title: "Updated Testing Resource" });
    expect(updated.status).toBe(200);
    expect(updated.body.title).toBe("Updated Testing Resource");

    const deleted = await request(app)
      .delete(`/api/resources/${created.body._id}`)
      .set("Authorization", `Bearer ${token}`);
    expect(deleted.status).toBe(200);
    expect(await Resource.exists({ _id: created.body._id })).toBeNull();
  });

  it("uploads an image for an authenticated admin", async () => {
    const onePixelPng = Buffer.from(
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Wl2fVUAAAAASUVORK5CYII=",
      "base64",
    );
    const response = await request(app)
      .post("/api/uploads/images")
      .set("Authorization", `Bearer ${token}`)
      .attach("image", onePixelPng, {
        filename: "test.png",
        contentType: "image/png",
      });

    expect(response.status).toBe(201);
    expect(response.body.url).toMatch(/^\/uploads\/.+\.png$/);

    const dirname = path.dirname(fileURLToPath(import.meta.url));
    const savedFile = path.resolve(dirname, "..", response.body.url.slice(1));
    await fs.unlink(savedFile);
  });
});
