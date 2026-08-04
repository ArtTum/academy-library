import mongoose from "mongoose";

const languageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Լեզվի անվանումը պարտադիր է։"],
      unique: true,
      trim: true,
      maxlength: 80,
    },
    description: {
      type: String,
      required: [true, "Լեզվի նկարագրությունը պարտադիր է։"],
      trim: true,
      maxlength: 2000,
    },
    origin: { type: String, trim: true, default: "", maxlength: 240 },
    usage: { type: String, trim: true, default: "", maxlength: 500 },
    level: { type: String, trim: true, default: "Սկսնակ — առաջադեմ" },
    logo: { type: String, trim: true, default: "", maxlength: 4 },
    color: {
      type: String,
      trim: true,
      default: "#e4674b",
      match: [/^#[0-9a-f]{6}$/i, "Գույնը պետք է լինի HEX ձևաչափով։"],
    },
  },
  { timestamps: true },
);

languageSchema.index({ name: "text", description: "text", usage: "text" });

export default mongoose.model("Language", languageSchema);
