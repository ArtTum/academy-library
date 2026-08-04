import mongoose from "mongoose";

const resourceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Ռեսուրսի վերնագիրը պարտադիր է։"],
      trim: true,
      maxlength: 180,
    },
    description: { type: String, trim: true, default: "", maxlength: 2000 },
    link: {
      type: String,
      required: [true, "Ռեսուրսի հղումը պարտադիր է։"],
      trim: true,
    },
    type: {
      type: String,
      enum: ["video", "article", "documentation"],
      required: [true, "Ռեսուրսի տեսակը պարտադիր է։"],
    },
    language: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Language",
      default: null,
      index: true,
    },
  },
  { timestamps: true },
);

export default mongoose.model("Resource", resourceSchema);
