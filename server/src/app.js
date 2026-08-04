import "dotenv/config";
import compression from "compression";
import cors from "cors";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import morgan from "morgan";
import path from "node:path";
import { fileURLToPath } from "node:url";
import authRoutes from "./routes/auth.routes.js";
import bookRoutes from "./routes/book.routes.js";
import commentRoutes from "./routes/comment.routes.js";
import languageRoutes from "./routes/language.routes.js";
import resourceRoutes from "./routes/resource.routes.js";
import searchRoutes from "./routes/search.routes.js";
import teacherRoutes from "./routes/teacher.routes.js";
import uploadRoutes from "./routes/upload.routes.js";
import { errorHandler, notFound } from "./middlewares/errorHandler.js";

const app = express();
const dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadsDirectory = path.resolve(dirname, "../uploads");
const configuredOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.disable("x-powered-by");
app.set("trust proxy", 1);
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  }),
);
app.use(compression());
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || configuredOrigins.includes(origin)) return callback(null, true);
      return callback(new Error("Origin is not allowed by CORS"));
    },
    credentials: false,
  }),
);
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));

if (process.env.NODE_ENV !== "test") {
  app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));
}

app.use(
  "/api",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: process.env.NODE_ENV === "test" ? 10000 : 500,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: { message: "Չափազանց շատ հարցումներ։ Փորձեք մի փոքր ուշ։" },
  }),
);

app.use("/uploads", express.static(uploadsDirectory, { maxAge: "7d" }));

app.get("/", (_req, res) => {
  res.json({
    name: "CodeShelf Academy API",
    status: "running",
    documentation: "/api/health",
  });
});

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/teachers", teacherRoutes);
app.use("/api/languages", languageRoutes);
app.use("/api/resources", resourceRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/search", searchRoutes);
app.use("/api/uploads", uploadRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
