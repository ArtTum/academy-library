import express from "express";
import {
  createComment,
  deleteComment,
  getAllComments,
  getComments,
  updateComment,
} from "../controllers/comment.controller.js";
import validate from "../middlewares/validate.js";
import verifyAdmin from "../middlewares/verifyToken.js";
import asyncHandler from "../utils/asyncHandler.js";
import {
  commentCreateSchema,
  commentUpdateSchema,
  idSchema,
} from "../validators/schemas.js";

const router = express.Router();

router.get("/", verifyAdmin, asyncHandler(getAllComments));
router.get("/:id", validate(idSchema), asyncHandler(getComments));
router.post("/", validate(commentCreateSchema), asyncHandler(createComment));
router.put(
  "/:id",
  verifyAdmin,
  validate(commentUpdateSchema),
  asyncHandler(updateComment),
);
router.delete(
  "/:id",
  verifyAdmin,
  validate(idSchema),
  asyncHandler(deleteComment),
);

export default router;
