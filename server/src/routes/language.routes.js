import express from "express";
import {
  getAllLanguages,
  getLanguageById,
  createLanguage,
  updateLanguage,
  deleteLanguage,
} from "../controllers/language.controller.js";

import verifyToken from "../middlewares/verifyToken.js";

const router = express.Router();

// Public
router.get("/", getAllLanguages);
router.get("/:id", getLanguageById);

// Admin
router.post("/", verifyToken, createLanguage);
router.put("/:id", verifyToken, updateLanguage);
router.delete("/:id", verifyToken, deleteLanguage);

export default router;