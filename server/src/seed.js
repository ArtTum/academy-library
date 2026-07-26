import mongoose from "mongoose";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import Book from "./models/Book.js";
import Language from "./models/Language.js";
import Teacher from "./models/Teacher.js";

dotenv.config();
await connectDB();

await Book.deleteMany();
await Language.deleteMany();
await Teacher.deleteMany();

const language = await Language.create({
  name: "JavaScript",
});

const teacher = await Teacher.create({
  name: "John Doe",
  bio: "Senior Developer",
  languages: ["JavaScript"],
});

await Book.create({
  title: "Mastering JavaScript",
  description: "Complete JS guide.",
  language: language._id,
  teacher: teacher._id,
  author: "John Doe",
  image: "https://placehold.co/500x600",
  downloadLink: "https://example.com",
});

console.log("Seed inserted!");
process.exit();