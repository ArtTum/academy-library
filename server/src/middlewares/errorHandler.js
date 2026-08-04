import multer from "multer";
import mongoose from "mongoose";

export function notFound(req, res) {
  res.status(404).json({
    message: `Երթուղին չի գտնվել՝ ${req.method} ${req.originalUrl}`,
  });
}

export function errorHandler(error, _req, res, _next) {
  let status = error.statusCode || 500;
  let message = error.message || "Սերվերի ներքին սխալ։";

  if (error instanceof mongoose.Error.ValidationError) {
    status = 400;
    message = Object.values(error.errors)
      .map((item) => item.message)
      .join(", ");
  }

  if (error instanceof mongoose.Error.CastError) {
    status = 400;
    message = "Սխալ նույնացուցիչ։";
  }

  if (error?.code === 11000) {
    status = 409;
    const field = Object.keys(error.keyPattern || {})[0] || "տվյալ";
    message = `${field} արժեքն արդեն օգտագործվում է։`;
  }

  if (error instanceof multer.MulterError) {
    status = 400;
    message =
      error.code === "LIMIT_FILE_SIZE"
        ? "Նկարի չափը չի կարող գերազանցել 5MB-ը։"
        : error.message;
  }

  if (process.env.NODE_ENV !== "test" && status >= 500) {
    console.error(error);
  }

  res.status(status).json({
    message,
    ...(process.env.NODE_ENV === "development" && { stack: error.stack }),
  });
}
