import express from "express";
import upload from "../middlewares/upload.js";
import verifyAdmin from "../middlewares/verifyToken.js";

const router = express.Router();

router.post("/images", verifyAdmin, upload.single("image"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "Ընտրեք նկար։" });
  }
  return res.status(201).json({
    url: `/uploads/${req.file.filename}`,
    filename: req.file.filename,
  });
});

export default router;
