import express from "express";
import {
  createTeacher,
  deleteTeacher,
  getAllTeachers,
  getTeacherById,
  updateTeacher,
} from "../controllers/teacher.controller.js";
import validate from "../middlewares/validate.js";
import verifyAdmin from "../middlewares/verifyToken.js";
import asyncHandler from "../utils/asyncHandler.js";
import {
  idSchema,
  teacherCreateSchema,
  teacherUpdateSchema,
} from "../validators/schemas.js";

const router = express.Router();

router.get("/", asyncHandler(getAllTeachers));
router.get("/:id", validate(idSchema), asyncHandler(getTeacherById));
router.post(
  "/",
  verifyAdmin,
  validate(teacherCreateSchema),
  asyncHandler(createTeacher),
);
router.put(
  "/:id",
  verifyAdmin,
  validate(teacherUpdateSchema),
  asyncHandler(updateTeacher),
);
router.delete(
  "/:id",
  verifyAdmin,
  validate(idSchema),
  asyncHandler(deleteTeacher),
);

export default router;
