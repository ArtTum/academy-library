import Book from "../models/Book.js";
import Language from "../models/Language.js";
import Teacher from "../models/Teacher.js";
import { escapeRegex } from "../utils/query.js";

export async function search(req, res) {
  const regex = new RegExp(escapeRegex(req.validatedQuery.q), "i");
  const [books, teachers, languages] = await Promise.all([
    Book.find({
      $or: [
        { title: regex },
        { author: regex },
        { shortDescription: regex },
      ],
    })
      .populate("language", "name logo color")
      .populate("teacher", "name image")
      .sort({ rating: -1 })
      .limit(8)
      .lean(),
    Teacher.find({
      $or: [{ name: regex }, { role: regex }, { languages: regex }],
    })
      .sort({ featured: -1, name: 1 })
      .limit(6)
      .lean(),
    Language.find({
      $or: [{ name: regex }, { description: regex }, { usage: regex }],
    })
      .sort({ name: 1 })
      .limit(6)
      .lean(),
  ]);

  res.json({
    books: books.map((book) => ({
      ...book,
      ratingsCount: book.ratings?.length || 0,
      ratings: undefined,
    })),
    teachers,
    languages,
  });
}
