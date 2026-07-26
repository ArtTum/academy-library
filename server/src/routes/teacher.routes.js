import express from "express";
import {
  getAllTeachers,
  getTeacherById,
  createTeacher,
  updateTeacher,
  deleteTeacher,
} from "../controllers/teacher.controller.js";

import verifyToken from "../middlewares/verifyToken.js";

const router = express.Router();

router.get("/", getAllTeachers);
router.get("/:id", getTeacherById);

router.post("/", verifyToken, createTeacher);
router.put("/:id", verifyToken, updateTeacher);
router.delete("/:id", verifyToken, deleteTeacher);

export default router;