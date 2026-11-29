import bcrypt from "bcryptjs";
import { success, z } from "zod";
import jwt from "jsonwebtoken";

import Admin from "../models/admin.model.js";

const loginSchema = z.object({
    email: z.string().email().trim().max(150),
    password: z.string().min(1).max(128)
})

export const adminLogin = async (req, res, next) => {
    try {
        const validation = loginSchema.safeParse(req.body);
        
        if (!validation.success) {
            return res.status(400).json({
                success: false,
                message: 'Invalid email or password format'
            });
        }
        const { email, password } = validation.data;
        
        const admin = await Admin.findOne({
            email: email.toLowerCase()
        }).select("+passwordHash");
        
        if (!admin || !admin.isActive) {
            return res.status(400).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            admin.passwordHash
        )
        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            })
        }

        const token = jwt.sign(
            { sub: admin._id.toString(), role: admin.role },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
        )

        res.status(200).json({
            success: true,
            message: 'Login successful',
            data: {
                token,
                admin: {
                    id: admin._id,
                    name: admin.name,
                    email: admin.email
                }
            }
        });
        

    } catch (error) {
        console.log(error);
        next(error);
    }
} 

export const getAdminProfile = async (req, res, next) => {
  try {
    const admin = await Admin.findById(req.admin.id).select(
      '_id name email createdAt'
    );
    console.log(admin,'dddd');
    
    if (!admin) {
      return res.status(404).json({
        success: false,
        message: 'Admin not found.'
      });
    }

    return res.status(200).json({
      success: true,
      data: admin
    });

  } catch (error) {
    next(error);
  }
};