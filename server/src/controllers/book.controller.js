import mongoose from "mongoose";
import Book from "../models/Book.js";
import Comment from "../models/Comment.js";
import {
  escapeRegex,
  getPagination,
  paginationPayload,
} from "../utils/query.js";

function publicBook(book) {
  const item = book.toObject ? book.toObject() : { ...book };
  item.ratingsCount = item.ratings?.length || 0;
  delete item.ratings;
  return item;
}

export async function getAllBooks(req, res) {
  const { limit, page, skip } = getPagination(req.query);
  const filter = {};
  const search = req.query.search?.trim();

  if (search) {
    const regex = new RegExp(escapeRegex(search), "i");
    filter.$or = [
      { title: regex },
      { author: regex },
      { shortDescription: regex },
    ];
  }
  if (req.query.featured === "true") filter.featured = true;
  if (mongoose.isValidObjectId(req.query.language)) {
    filter.language = req.query.language;
  }

  const sort =
    req.query.sort === "rating"
      ? { rating: -1, createdAt: -1 }
      : req.query.sort === "title"
        ? { title: 1 }
        : { createdAt: -1 };

  const [books, total] = await Promise.all([
    Book.find(filter)
      .populate("language", "name logo color")
      .populate("teacher", "name image role")
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .lean(),
    Book.countDocuments(filter),
  ]);

  res.json(
    paginationPayload(books.map(publicBook), total, page, limit),
  );
}

export async function getBookById(req, res) {
  const book = await Book.findById(req.params.id)
    .populate("language", "name logo color description")
    .populate("teacher", "name image role workplace");
  if (!book) return res.status(404).json({ message: "Գիրքը չի գտնվել։" });
  return res.json(publicBook(book));
}

export async function createBook(req, res) {
  const book = await Book.create(req.body);
  await book.populate([
    { path: "language", select: "name logo color" },
    { path: "teacher", select: "name image role" },
  ]);
  res.status(201).json(publicBook(book));
}

export async function updateBook(req, res) {
  const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  })
    .populate("language", "name logo color")
    .populate("teacher", "name image role");
  if (!book) return res.status(404).json({ message: "Գիրքը չի գտնվել։" });
  return res.json(publicBook(book));
}

export async function deleteBook(req, res) {
  const book = await Book.findByIdAndDelete(req.params.id);
  if (!book) return res.status(404).json({ message: "Գիրքը չի գտնվել։" });
  await Comment.deleteMany({ bookId: book._id });
  return res.json({ message: "Գիրքը ջնջվեց։" });
}

export async function rateBook(req, res) {
  const book = await Book.findById(req.params.id).select("ratings rating");
  if (!book) return res.status(404).json({ message: "Գիրքը չի գտնվել։" });

  book.ratings.push(req.body.value);
  if (book.ratings.length > 1000) book.ratings.shift();
  book.rating = Number(
    (
      book.ratings.reduce((total, rating) => total + rating, 0) /
      book.ratings.length
    ).toFixed(1),
  );
  await book.save();

  return res.json({
    rating: book.rating,
    ratingsCount: book.ratings.length,
  });
}
