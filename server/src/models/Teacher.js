import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
  title: String,
  link: String,
});

const teacherSchema = new mongoose.Schema({
  name: { type: String, required: true },
  image: String,
  languages: [{ type: String }],
  bio: String,
  experience: String,
  projects: [projectSchema],
});

export default mongoose.model("Teacher", teacherSchema);