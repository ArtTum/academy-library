import express from "express";
import verifyToken from "../middlewares/verifyToken.js";
import {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
} from "../controllers/book.controller.js";
import { rateBook } from "../controllers/rating.controller.js";
import verifyAdmin from "../middlewares/verifyToken.js";

const router = express.Router();

router.get("/", getAllBooks);
router.post("/:id/rate", rateBook);
router.get("/:id", getBookById);

router.post("/", verifyToken, createBook);
router.put("/:id", verifyAdmin, updateBook);
router.delete("/:id", verifyAdmin, deleteBook);

export default router;