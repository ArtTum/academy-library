import express from "express";
import { search } from "../controllers/search.controller.js";
import validate from "../middlewares/validate.js";
import asyncHandler from "../utils/asyncHandler.js";
import { searchSchema } from "../validators/schemas.js";

const router = express.Router();

router.get("/", validate(searchSchema), asyncHandler(search));

export default router;
