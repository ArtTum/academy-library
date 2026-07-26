import Book from "../models/Book.js";

export const rateBook = async (req, res) => {
  try {
    const { value } = req.body;
    const { id } = req.params;

    console.log("BODY:", req.body);
    console.log("VALUE:", value);
    console.log("TYPE:", typeof value);

    if (value === undefined || value === null) {
      return res.status(400).json({ message: "Rating is required" });
    }

    const numericValue = Number(value);

    if (isNaN(numericValue) || numericValue < 1 || numericValue > 5) {
      return res.status(400).json({ message: "Rating must be 1-5" });
    }

    const book = await Book.findById(id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    book.ratings.push(numericValue);

    if (book.ratings.length > 50) {
      book.ratings.shift();
    }

    const total = book.ratings.reduce((sum, r) => sum + r, 0);
    book.rating = +(total / book.ratings.length).toFixed(1);

    await book.save();

    res.json({
      rating: book.rating,
      ratingsCount: book.ratings.length,
    });

  } catch (error) {
    console.error("Rate error:", error);
    res.status(500).json({ message: error.message });
  }
};