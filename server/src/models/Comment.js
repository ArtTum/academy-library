import mongoose from "mongoose";

const commentSchema = new mongoose.Schema(
  {
    bookId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Book",
      default: null,
      index: true,
    },
    resourceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Resource",
      default: null,
      index: true,
    },
    text: {
      type: String,
      required: [true, "Մեկնաբանությունը պարտադիր է։"],
      trim: true,
      minlength: 2,
      maxlength: 1000,
    },
    author: {
      type: String,
      default: "Անանուն ընթերցող",
      trim: true,
      maxlength: 80,
    },
  },
  { timestamps: true },
);

commentSchema.pre("validate", function validateParent(next) {
  if (Boolean(this.bookId) === Boolean(this.resourceId)) {
    return next(
      new Error("Նշեք միայն գիրք կամ միայն ռեսուրս մեկնաբանության համար։"),
    );
  }
  return next();
});

export default mongoose.model("Comment", commentSchema);
