import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import { seedDatabase } from "./seedData.js";

const mongoServer = await MongoMemoryServer.create({
  instance: {
    dbName: "academy-library-demo",
    launchTimeout: 60000,
  },
});

process.env.NODE_ENV = "development";
process.env.MONGO_URI = mongoServer.getUri();
process.env.JWT_SECRET =
  process.env.JWT_SECRET || "demo-only-jwt-secret-change-before-production-2026";
process.env.ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@codeshelf.am";
process.env.ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "Admin123!";

const { default: app } = await import("./app.js");
await connectDB(process.env.MONGO_URI);
await seedDatabase({
  adminEmail: process.env.ADMIN_EMAIL,
  adminPassword: process.env.ADMIN_PASSWORD,
});

const port = Number(process.env.PORT) || 5000;
const server = app.listen(port, () => {
  console.log(`Demo API: http://localhost:${port}`);
  console.log(`Demo admin: ${process.env.ADMIN_EMAIL} / ${process.env.ADMIN_PASSWORD}`);
  console.log("Demo data is temporary and resets whenever this process restarts.");
});

async function shutdown() {
  await new Promise((resolve) => server.close(resolve));
  await mongoose.disconnect();
  await mongoServer.stop();
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
