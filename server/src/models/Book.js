import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Գրքի վերնագիրը պարտադիր է։"],
      trim: true,
      maxlength: 180,
    },
    shortDescription: {
      type: String,
      required: [true, "Կարճ նկարագրությունը պարտադիր է։"],
      trim: true,
      maxlength: 240,
    },
    description: {
      type: String,
      required: [true, "Նկարագրությունը պարտադիր է։"],
      trim: true,
      maxlength: 10000,
    },
    language: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Language",
      required: [true, "Ծրագրավորման լեզուն պարտադիր է։"],
      index: true,
    },
    teacher: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Teacher",
      default: null,
      index: true,
    },
    author: {
      type: String,
      required: [true, "Հեղինակը պարտադիր է։"],
      trim: true,
      maxlength: 120,
    },
    level: {
      type: String,
      enum: ["Սկսնակ", "Միջին", "Առաջադեմ"],
      default: "Սկսնակ",
    },
    rating: { type: Number, min: 0, max: 5, default: 0 },
    ratings: {
      type: [Number],
      default: [],
      validate: {
        validator: (values) =>
          values.every((value) => value >= 1 && value <= 5),
        message: "Գնահատականը պետք է լինի 1-ից 5։",
      },
    },
    image: { type: String, trim: true, default: "" },
    downloadLink: { type: String, trim: true, default: "" },
    chapters: [{ type: String, trim: true, maxlength: 180 }],
    featured: { type: Boolean, default: false, index: true },
  },
  { timestamps: true },
);

bookSchema.index({
  title: "text",
  author: "text",
  shortDescription: "text",
  description: "text",
}, {
  default_language: "none",
  language_override: "searchLanguage",
});

export default mongoose.model("Book", bookSchema);
