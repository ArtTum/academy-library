import jwt from "jsonwebtoken";
import asyncHandler from "../utils/asyncHandler.js";
import Admin from "../models/Admin.js";

const verifyAdmin = asyncHandler(async (req, res, next) => {
  const [scheme, token] = (req.headers.authorization || "").split(" ");

  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ message: "Մուտք գործելը պարտադիր է։" });
  }

  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({ message: "Մուտքի ժամկետը լրացել է։" });
  }

  if (!["admin", "superadmin"].includes(payload.role)) {
    return res.status(403).json({ message: "Ադմինի հասանելիություն է պետք։" });
  }

  const admin = await Admin.findById(payload.id).select("_id email role");
  if (!admin) {
    return res.status(401).json({ message: "Ադմինի հաշիվը չի գտնվել։" });
  }

  req.admin = admin;
  req.userId = admin._id;
  return next();
});

export default verifyAdmin;
