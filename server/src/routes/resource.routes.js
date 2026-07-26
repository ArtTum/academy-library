import express from "express";
import {
  getAllResources,
  getResourceById,
  createResource,
  updateResource,
  deleteResource,
} from "../controllers/resource.controller.js";

import verifyToken from "../middlewares/verifyToken.js";

const router = express.Router();

router.get("/", getAllResources);
router.get("/:id", getResourceById);

router.post("/", verifyToken, createResource);
router.put("/:id", verifyToken, updateResource);
router.delete("/:id", verifyToken, deleteResource);

export default router;