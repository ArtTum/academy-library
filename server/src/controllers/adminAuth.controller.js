import Admin from "../models/Admin";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const loginAdmin = async(req, res) => {
    try {
        const {email, password} = req.body;

        //basic validatiion
        if(!email || !password) {
            return res.status(400).json({message: "Access denied!"});
        }

        //find admin
        const admin = await Admin.findOne({email});
        if(!admin) {
            return res.status(401).json({message: "Access denied!"});
        }

        //compare password
        const isMatch = await bcrypt.compare(password, admin.password);
        if(!isMatch) {
            return res.status(401).json({message: "Access denied!"});
        }

        //sign token
        const token = jwt.sign(
            {
                id: admin._id,
                role: admin.role,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d",
            }
        );

        //success
        res.json({token});
    } catch(error) {
        console.error("Admin login eror:", error);
        res.status(500).json({message: error.message});
    }
};