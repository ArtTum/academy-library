import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./src/config/db.js";

import authRoutes from "./src/routes/auth.routes.js";
import bookRoutes from "./src/routes/book.routes.js";
import teacherRoutes from "./src/routes/teacher.routes.js";
import languageRoutes from "./src/routes/language.routes.js";
import resourceRoutes from "./src/routes/resource.routes.js";
import commentRoutes from "./src/routes/comment.routes.js";

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/teachers", teacherRoutes);
app.use("/api/languages", languageRoutes);
app.use("/api/resources", resourceRoutes);
app.use("/api/comments", commentRoutes);

app.get("/", (req, res) => {
  res.send("Backend running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});