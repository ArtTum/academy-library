import Book from "../models/Book.js";
import Comment from "../models/Comment.js";
import Resource from "../models/Resource.js";
import { getPagination, paginationPayload } from "../utils/query.js";

export async function getAllComments(req, res) {
  const { limit, page, skip } = getPagination(req.query, 100);
  const [comments, total] = await Promise.all([
    Comment.find()
      .populate("bookId", "title")
      .populate("resourceId", "title")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Comment.countDocuments(),
  ]);
  res.json(paginationPayload(comments, total, page, limit));
}

export async function getComments(req, res) {
  const comments = await Comment.find({
    $or: [{ bookId: req.params.id }, { resourceId: req.params.id }],
  })
    .sort({ createdAt: -1 })
    .lean();
  res.json({ items: comments });
}

export async function createComment(req, res) {
  if (req.body.bookId && !(await Book.exists({ _id: req.body.bookId }))) {
    return res.status(404).json({ message: "Գիրքը չի գտնվել։" });
  }
  if (
    req.body.resourceId &&
    !(await Resource.exists({ _id: req.body.resourceId }))
  ) {
    return res.status(404).json({ message: "Ռեսուրսը չի գտնվել։" });
  }
  const comment = await Comment.create(req.body);
  res.status(201).json(comment);
}

export async function updateComment(req, res) {
  const comment = await Comment.findByIdAndUpdate(
    req.params.id,
    { text: req.body.text },
    { new: true, runValidators: true },
  );
  if (!comment)
    return res.status(404).json({ message: "Մեկնաբանությունը չի գտնվել։" });
  return res.json(comment);
}

export async function deleteComment(req, res) {
  const comment = await Comment.findByIdAndDelete(req.params.id);
  if (!comment)
    return res.status(404).json({ message: "Մեկնաբանությունը չի գտնվել։" });
  return res.json({ message: "Մեկնաբանությունը ջնջվեց։" });
}
