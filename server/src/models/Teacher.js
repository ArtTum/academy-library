import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    link: { type: String, trim: true, default: "" },
  },
  { _id: true },
);

const teacherSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Դասախոսի անունը պարտադիր է։"],
      trim: true,
      maxlength: 120,
      index: true,
    },
    role: { type: String, trim: true, default: "Դասախոս", maxlength: 120 },
    workplace: { type: String, trim: true, default: "", maxlength: 180 },
    experience: { type: String, trim: true, default: "", maxlength: 120 },
    image: { type: String, trim: true, default: "" },
    languages: [{ type: String, trim: true, maxlength: 80 }],
    bio: {
      type: String,
      required: [true, "Դասախոսի կարճ կենսագրությունը պարտադիր է։"],
      trim: true,
      maxlength: 1000,
    },
    about: { type: String, trim: true, default: "", maxlength: 5000 },
    projects: { type: [projectSchema], default: [] },
    featured: { type: Boolean, default: false, index: true },
  },
  { timestamps: true },
);

teacherSchema.index({ name: "text", role: "text", bio: "text" });

export default mongoose.model("Teacher", teacherSchema);
