import express from "express";
import {
  createLanguage,
  deleteLanguage,
  getAllLanguages,
  getLanguageById,
  updateLanguage,
} from "../controllers/language.controller.js";
import validate from "../middlewares/validate.js";
import verifyAdmin from "../middlewares/verifyToken.js";
import asyncHandler from "../utils/asyncHandler.js";
import {
  idSchema,
  languageCreateSchema,
  languageUpdateSchema,
} from "../validators/schemas.js";

const router = express.Router();

router.get("/", asyncHandler(getAllLanguages));
router.get("/:id", validate(idSchema), asyncHandler(getLanguageById));
router.post(
  "/",
  verifyAdmin,
  validate(languageCreateSchema),
  asyncHandler(createLanguage),
);
router.put(
  "/:id",
  verifyAdmin,
  validate(languageUpdateSchema),
  asyncHandler(updateLanguage),
);
router.delete(
  "/:id",
  verifyAdmin,
  validate(idSchema),
  asyncHandler(deleteLanguage),
);

export default router;
