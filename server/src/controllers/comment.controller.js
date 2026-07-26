import Comment from "../models/Comment.js";


//GET comments by bookId
export const getCommentsByBook = async (req, res) => {
  try {
    const { bookId } = req.params;

    const comments = await Comment.find({ bookId })
      .sort({ createdAt: -1 });

    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getComments = async (req, res) => {
  try {
    const { id } = req.params;

    const comments = await Comment.find({
      $or: [{ bookId: id }, { resourceId: id }],
    }).sort({ createdAt: -1 });

    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


//CREATE
export const createComment = async (req, res) => {
  try {
    const { bookId, resourceId, text, author } = req.body;

    if ((!bookId && !resourceId) || !text) {
      return res
        .status(400)
        .json({ message: "Book or Resource and text required" });
    }

    const comment = await Comment.create({
      bookId,
      resourceId,
      text,
      author,
    });

    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


//UPDATE
export const updateComment = async (req, res) => {
  try {
    const { text } = req.body;

    const updated = await Comment.findByIdAndUpdate(
      req.params.id,
      { text },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Comment not found" });
    }

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


//DELETE
export const deleteComment = async (req, res) => {
  try {
    const deleted = await Comment.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Comment not found" });
    }

    res.json({ message: "Comment deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};