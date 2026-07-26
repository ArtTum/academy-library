import mongoose from "mongoose";

const resourceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    link: { type: String, required: true },
    type: {
      type: String,
      enum: ["video", "article", "documentation"],
      required: true,
    },
    language: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("Resource", resourceSchema);