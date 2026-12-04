import mongoose from "mongoose";
import { z } from "zod";
import skills from "../models/skills.model.js";


const skillSchema = z.object({
    name: z.string().min(2).max(50),
    category: z.enum(['Frontend', 'Backend', 'Database', 'Tools']),
    level: z.coerce.number().min(0).max(100),
    sortOrder: z.coerce.number().min(0).default(0),
    isPublished: z.boolean().default(true)
});

export const getSkills = async (req, res, next) => {
    try {
        const skill = await skills.find({ isPublished: true })
            .sort({ category: 1, sortOrder: 1, name: 1 }).lean()

        if (!skill) {
            return res.status(400).json({
                success: false,
                message: "Skills are not found!"
            })
        }

        return res.status(200).json({
            success: true,
            message: "skill fetch successfully",
            count: skill.length,
            data: skill
        })
    }
    catch (error) {
        next(error)
    }
}

//admin skills
export const getAdminSkills = async (req, res, next) => {
    try {
        const skill = await skills.find()
            .sort({ category: 1, sortOrder: 1, name: 1 }).lean()

        if (!skill) {
            return res.status(400).json({
                success: false,
                message: "Skills are not found!"
            })
        }

        return res.status(200).json({
            success: true,
            message: "skill fetch successfully",
            count: skill.length,
            data: skill
        })
    }
    catch (error) {
        next(error)
    }
}

export const createSkills = async (req, res, next) => {
    try {
        const validation = skillSchema.safeParse(req.body);

        if (!validation.success) {
            return res.status(400).json({
                success: false,
                message: "Invalid skills details",
                error: validation.error.flatten().fieldErrors
            })
        }
        
        const skill = await skills.create(validation.data);
        return res.status(201).json({
            success: true,
            message: "skills created successfully",
            data: skill
        })
    }
    catch (error) {
        next(error)
    }
}

// update skills 
export const updateSkill = async (req, res, next) => {
    try {
        const id = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "invalid id",
            })
        }
        const updateSchema = skillSchema.partial();
        const validation = updateSchema.safeParse(req.body);

        if (!validation.success || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                success: false,
                message: "invalid skills data",
                error: validation.success ? undefined : validation.error.flatten().fieldErrors
            })
        }

        const skill = await skills.findByIdAndUpdate(id, { $set: validation.data },
            { new: true, runValidators: true }
        )

        if (!skill) {
            return res.status(400).json({
                success: false,
                message: "skills data not found!"
            })
        }

        return res.status(200).json({
            success: true,
            message: 'skill updated succesfully!',
            data: skill
        })
    } catch (error) {
        next(error)
    }
}

// delete skill 
export const deleteSkills = async (req, res, next) => {
    try {
        const id = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "invalid id",
            })
        }

        const skill = await skills.findOneAndDelete(id);

        if (!skill) {
            return res.status(400).json({
                success: false,
                message: 'skill not found!',
            })
        }

        return res.status(200).json({
            success: true,
            message: 'skill delted successfully!',
            data: skill
        })
    }
    catch (error) {
        next(error)
    }
}