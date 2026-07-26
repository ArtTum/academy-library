import mongoose from "mongoose";

const languageSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  description: String,
  origin: String,
  usage: String,
  logo: String,
});

export default mongoose.model("Language", languageSchema);