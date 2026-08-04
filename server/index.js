import "dotenv/config";
import connectDB from "./src/config/db.js";
import app from "./src/app.js";

const port = Number(process.env.PORT) || 5000;

if (!process.env.MONGO_URI) {
  throw new Error("MONGO_URI is required. Copy .env.example to .env.");
}

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  throw new Error("JWT_SECRET must contain at least 32 characters.");
}

await connectDB(process.env.MONGO_URI);

const server = app.listen(port, () => {
  console.log(`CodeShelf API is running on http://localhost:${port}`);
});

async function shutdown(signal) {
  console.log(`${signal} received. Closing server safely…`);
  server.close(() => process.exit(0));
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
