import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import { seedDatabase } from "./seedData.js";

if (!process.env.MONGO_URI) {
  throw new Error("MONGO_URI is required.");
}

if (process.env.NODE_ENV === "production" && !process.env.ADMIN_PASSWORD) {
  throw new Error(
    "ADMIN_PASSWORD is required when seeding a production database.",
  );
}

await connectDB(process.env.MONGO_URI);
const result = await seedDatabase();

console.log("Demo data inserted successfully.");
console.log(`Admin email: ${result.admin.email}`);
console.log(
  "Admin password: the value from ADMIN_PASSWORD (or Admin123! in development).",
);
console.log(result.counts);

await mongoose.disconnect();
