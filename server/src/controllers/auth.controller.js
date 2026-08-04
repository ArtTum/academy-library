import jwt from "jsonwebtoken";
import Admin from "../models/Admin.js";

function publicAdmin(admin) {
  return {
    id: admin._id,
    email: admin.email,
    role: admin.role,
  };
}

export async function login(req, res) {
  const { email, password } = req.body;
  const admin = await Admin.findOne({ email: email.toLowerCase() }).select(
    "+password",
  );

  if (!admin || !(await admin.comparePassword(password))) {
    return res.status(401).json({ message: "Սխալ էլ․ հասցե կամ գաղտնաբառ։" });
  }

  const token = jwt.sign(
    { id: admin._id.toString(), role: admin.role },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "8h",
      issuer: "codeshelf-academy",
      audience: "codeshelf-admin",
    },
  );

  return res.json({ token, admin: publicAdmin(admin) });
}

export function getCurrentAdmin(req, res) {
  res.json({ admin: publicAdmin(req.admin) });
}
