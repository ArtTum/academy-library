import express from "express";
import {
  getComments,
  createComment,
  updateComment,
  deleteComment,
} from "../controllers/comment.controller.js";

const router = express.Router();

// GET by bookId or resourceId
router.get("/:id", getComments);

// CREATE
router.post("/", createComment);

// UPDATE
router.put("/:id", updateComment);

// DELETE
router.delete("/:id", deleteComment);

export default router;