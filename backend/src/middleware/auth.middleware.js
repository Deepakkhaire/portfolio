import jwt from "jsonwebtoken";
import mongoose from "mongoose";

import Admin from "../models/admin.model.js";

export const verifyAdmin = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization
        console.log(authHeader,'auth');
        
        if (!authHeader?.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                message: "Authorization required!"
            })
        }

        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (
            typeof decoded === 'string' ||
            decoded.role !== 'admin' ||
            !mongoose.isValidObjectId(decoded.sub)
        ) {
            return res.status(401).json({
                success: false,
                message: 'Invalid authentication token'
            });
        }
        const admin = await Admin.findOne({
            _id: decoded.sub,
            isActive: true,
            role: 'admin'
        }).select('_id name email role');

        if (!admin) {
            return res.status(401).json({
                success: false,
                message: 'Admin account unavailable'
            });
        }

        req.admin = admin;

        next();
    }
    catch {
        return res.status(401).json({
            success: false,
            message: 'Invalid or expired token'
        });
    }

}