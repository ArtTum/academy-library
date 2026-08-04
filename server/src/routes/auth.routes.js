import express from "express";
import rateLimit from "express-rate-limit";
import {
  getCurrentAdmin,
  login,
} from "../controllers/auth.controller.js";
import validate from "../middlewares/validate.js";
import verifyAdmin from "../middlewares/verifyToken.js";
import asyncHandler from "../utils/asyncHandler.js";
import { loginSchema } from "../validators/schemas.js";

const router = express.Router();
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: process.env.NODE_ENV === "test" ? 1000 : 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { message: "Մուտքի չափազանց շատ փորձ։ Փորձեք 15 րոպե անց։" },
});

router.post("/login", loginLimiter, validate(loginSchema), asyncHandler(login));
router.get("/me", verifyAdmin, getCurrentAdmin);

export default router;
