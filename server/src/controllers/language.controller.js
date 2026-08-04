import Book from "../models/Book.js";
import Language from "../models/Language.js";
import {
  escapeRegex,
  getPagination,
  paginationPayload,
} from "../utils/query.js";

export async function getAllLanguages(req, res) {
  const { limit, page, skip } = getPagination(req.query);
  const filter = {};
  if (req.query.search?.trim()) {
    const regex = new RegExp(escapeRegex(req.query.search.trim()), "i");
    filter.$or = [{ name: regex }, { description: regex }, { usage: regex }];
  }

  const [languages, total] = await Promise.all([
    Language.find(filter).sort({ name: 1 }).skip(skip).limit(limit).lean(),
    Language.countDocuments(filter),
  ]);
  const counts = await Book.aggregate([
    { $match: { language: { $in: languages.map((item) => item._id) } } },
    { $group: { _id: "$language", count: { $sum: 1 } } },
  ]);
  const countMap = new Map(counts.map((item) => [String(item._id), item.count]));
  const items = languages.map((language) => ({
    ...language,
    booksCount: countMap.get(String(language._id)) || 0,
  }));

  res.json(paginationPayload(items, total, page, limit));
}

export async function getLanguageById(req, res) {
  const language = await Language.findById(req.params.id).lean();
  if (!language)
    return res.status(404).json({ message: "Լեզուն չի գտնվել։" });

  const books = await Book.find({ language: language._id })
    .populate("language", "name logo color")
    .populate("teacher", "name image")
    .sort({ rating: -1, createdAt: -1 })
    .lean();
  res.json({
    ...language,
    books: books.map((book) => ({
      ...book,
      ratingsCount: book.ratings?.length || 0,
      ratings: undefined,
    })),
  });
}

export async function createLanguage(req, res) {
  const language = await Language.create(req.body);
  res.status(201).json(language);
}

export async function updateLanguage(req, res) {
  const language = await Language.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!language)
    return res.status(404).json({ message: "Լեզուն չի գտնվել։" });
  return res.json(language);
}

export async function deleteLanguage(req, res) {
  const booksCount = await Book.countDocuments({ language: req.params.id });
  if (booksCount > 0) {
    return res.status(409).json({
      message: `Լեզուն հնարավոր չէ ջնջել, քանի դեռ ունի ${booksCount} կապված գիրք։`,
    });
  }
  const language = await Language.findByIdAndDelete(req.params.id);
  if (!language)
    return res.status(404).json({ message: "Լեզուն չի գտնվել։" });
  return res.json({ message: "Լեզուն ջնջվեց։" });
}
