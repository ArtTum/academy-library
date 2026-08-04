import express from "express";
import {
  createBook,
  deleteBook,
  getAllBooks,
  getBookById,
  rateBook,
  updateBook,
} from "../controllers/book.controller.js";
import validate from "../middlewares/validate.js";
import verifyAdmin from "../middlewares/verifyToken.js";
import asyncHandler from "../utils/asyncHandler.js";
import {
  bookCreateSchema,
  bookUpdateSchema,
  idSchema,
  ratingSchema,
} from "../validators/schemas.js";

const router = express.Router();

router.get("/", asyncHandler(getAllBooks));
router.get("/:id", validate(idSchema), asyncHandler(getBookById));
router.post("/:id/rate", validate(ratingSchema), asyncHandler(rateBook));
router.post(
  "/",
  verifyAdmin,
  validate(bookCreateSchema),
  asyncHandler(createBook),
);
router.put(
  "/:id",
  verifyAdmin,
  validate(bookUpdateSchema),
  asyncHandler(updateBook),
);
router.delete(
  "/:id",
  verifyAdmin,
  validate(idSchema),
  asyncHandler(deleteBook),
);

export default router;
