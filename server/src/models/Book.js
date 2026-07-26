import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    shortDescription: String,
    description: String,
    language: { type: String, required: true, trim: true }, // օգտագործում ենք String
    teacher: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Teacher",
    },
    author: String,
    rating: { type: Number, default: 0 },
    ratings: { type: [Number], default: [] },
    image: String,
    downloadLink: String,
  },
  { timestamps: true }
);

export default mongoose.model("Book", bookSchema);