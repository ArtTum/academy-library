import express from "express";
import {
  createResource,
  deleteResource,
  getAllResources,
  getResourceById,
  updateResource,
} from "../controllers/resource.controller.js";
import validate from "../middlewares/validate.js";
import verifyAdmin from "../middlewares/verifyToken.js";
import asyncHandler from "../utils/asyncHandler.js";
import {
  idSchema,
  resourceCreateSchema,
  resourceUpdateSchema,
} from "../validators/schemas.js";

const router = express.Router();

router.get("/", asyncHandler(getAllResources));
router.get("/:id", validate(idSchema), asyncHandler(getResourceById));
router.post(
  "/",
  verifyAdmin,
  validate(resourceCreateSchema),
  asyncHandler(createResource),
);
router.put(
  "/:id",
  verifyAdmin,
  validate(resourceUpdateSchema),
  asyncHandler(updateResource),
);
router.delete(
  "/:id",
  verifyAdmin,
  validate(idSchema),
  asyncHandler(deleteResource),
);

export default router;
