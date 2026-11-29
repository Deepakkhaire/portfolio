
import mongoose from 'mongoose';
import { z } from 'zod';
import Project from '../models/projects.model.js';

const projectSchema = z.object({
    title: z.string().trim().min(2).max(120),
    description: z.string().trim().min(10).max(2000),
    image: z.string().trim().max(1000).default(''),
    technologies: z.array(
        z.string().trim().min(1).max(40)
    ).max(20).default([]),
    githubUrl: z.string().trim().max(1000).default(''),
    liveUrl: z.string().trim().max(1000).default(''),
    featured: z.boolean().default(false),
    isPublished: z.boolean().default(true)
});

// Public: Get published projects
export const getProjects = async (req, res, next) => {
    try {
        const projects = await Project.find({
            isPublished: true
        })
        .sort({ createdAt: -1 })
        .lean();

        return res.status(200).json({
            success: true,
            data: projects
        });
    } catch (error) {
        next(error);
    }
};

// Admin: Get all projects
export const getAdminProjects = async (req, res, next) => {
    try {
        const projects = await Project.find()
            .sort({ createdAt: -1 })
            .lean();

        return res.status(200).json({
            success: true,
            data: projects
        });
    } catch (error) {
        next(error);
    }
};

// Admin: Create project
export const createProject = async (req, res, next) => {
    try {
        const validation = projectSchema.safeParse(req.body);

        if (!validation.success) {
            return res.status(400).json({
                success: false,
                message: 'Invalid project details.',
                errors: validation.error.issues
            });
        }

        const project = await Project.create(validation.data);

        return res.status(201).json({
            success: true,
            message: 'Project has been created!',
            data: project
        });
    } catch (error) {
        next(error);
    }
};

// Admin: Update project
export const updateProject = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid project ID.'
            });
        }

        const validation = projectSchema.partial().safeParse(req.body);

        if (
            !validation.success ||
            Object.keys(validation.data ?? {}).length === 0
        ) {
            return res.status(400).json({
                success: false,
                message: 'Required valid data for update.'
            });
        }

        const project = await Project.findByIdAndUpdate(
            id,
            validation.data,
            {
                new: true,
                runValidators: true
            }
        );

        if (!project) {
            return res.status(404).json({
                success: false,
                message: 'Project not found!'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Project updated successfully!',
            data: project
        });

    } catch (error) {
        next(error);
    }
};

// Admin: Delete project
export const deleteProject = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid project ID.'
            });
        }

        const project = await Project.findByIdAndDelete(id);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: 'Project not found!'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Project deleted successfully!'
        });

    } catch (error) {
        next(error);
    }
};
