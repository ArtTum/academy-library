import Book from "../models/Book.js";
import Teacher from "../models/Teacher.js";
import {
  escapeRegex,
  getPagination,
  paginationPayload,
} from "../utils/query.js";

export async function getAllTeachers(req, res) {
  const { limit, page, skip } = getPagination(req.query);
  const filter = {};
  if (req.query.featured === "true") filter.featured = true;
  if (req.query.search?.trim()) {
    const regex = new RegExp(escapeRegex(req.query.search.trim()), "i");
    filter.$or = [{ name: regex }, { role: regex }, { languages: regex }];
  }

  const [teachers, total] = await Promise.all([
    Teacher.find(filter).sort({ featured: -1, name: 1 }).skip(skip).limit(limit).lean(),
    Teacher.countDocuments(filter),
  ]);
  res.json(paginationPayload(teachers, total, page, limit));
}

export async function getTeacherById(req, res) {
  const teacher = await Teacher.findById(req.params.id).lean();
  if (!teacher)
    return res.status(404).json({ message: "Դասախոսը չի գտնվել։" });

  const books = await Book.find({ teacher: teacher._id })
    .populate("language", "name logo color")
    .sort({ rating: -1, createdAt: -1 })
    .limit(4)
    .lean();
  return res.json({
    ...teacher,
    books: books.map((book) => ({
      ...book,
      ratingsCount: book.ratings?.length || 0,
      ratings: undefined,
    })),
  });
}

export async function createTeacher(req, res) {
  const teacher = await Teacher.create(req.body);
  res.status(201).json(teacher);
}

export async function updateTeacher(req, res) {
  const teacher = await Teacher.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!teacher)
    return res.status(404).json({ message: "Դասախոսը չի գտնվել։" });
  return res.json(teacher);
}

export async function deleteTeacher(req, res) {
  const teacher = await Teacher.findByIdAndDelete(req.params.id);
  if (!teacher)
    return res.status(404).json({ message: "Դասախոսը չի գտնվել։" });
  await Book.updateMany({ teacher: teacher._id }, { $set: { teacher: null } });
  return res.json({ message: "Դասախոսը ջնջվեց։" });
}
