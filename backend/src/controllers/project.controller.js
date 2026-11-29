import { success, z } from "zod";
import Project from "../models/projects.model.js";

const projectSchema = z.object({

    title: z.string().trim().min(2).max(120),

    description: z.string().trim().min(10).max(2000),

    image: z.string().max(1000).default(''),

    technologies: z.array(
        z.string().trim().min(1).max(40)
    ).max(20).default([]),

    githubUrl: z.string().max(1000).default(''),

    liveUrl: z.string().max(1000).default(''),

    featured: z.boolean().default(false),

    isPublished: z.boolean().default(true)

})

export const getProjects = async (req, res, next) => {
    try {
        const projects = await Project.find({ isPublished: true }).sort({ createdAt: -1 }).lean();
        res.json({
            success: true,
            data: projects
        })
    }
    catch (error) {
        next(error)
    }
}

export const getAdminProjects = async (req, res, next) => {
    try {
        const projects = await Project.find().sort({ createdAt: -1 }).lean();
        res.json({
            success: true,
            data: projects
        })
    }
    catch (error) {
        next(error)
    }
}

export const createProject = async (req, res, next) => {
    try {
        const validation = projectSchema.safeParse(req.body);

        if (!validation.success) {
            return res.status(400).json({
                success: false,
                error: validation.error.issues
            })
        }

        const project = await Project.create(validation.data)

        return res.status(201).json({
            success: true,
            message: 'Project has been created!',
            data: project
        })
    }
    catch (error) {
        next(error)
    }
}

export const updateProject = async (req, res, next) => {
    try {
        const validation = projectSchema.partial().safeParse(req.body);

        if (!validation.success ||
            Object.keys(validation.data ?? {}).length === 0
        ) {
            return res.status(400).json({
                success: false,
                message: 'Required valid data for update'
            });
        }

        const project = await Project.findByIdAndUpdate(req.params.id, validation.data, {new : true, runValidators : true});

        if(!project){
            res.status(404).json({
                success : false,
                message : "project not found!"
            })
        }

        res.json({
            success : true,
            message : "project updated succesfully!",
            data : project
        })
    }
    catch (error) {
        next(error)
    }
}


export const deleteProject = async (req, res, next)=>{
    try{
        const project = await Project.findByIdAndDelete(req.params.id);

        if(!project){
            return res.status(404).json({
                success : false,
                message : 'project not found!'
            })
        }

        res.json({
            success : true,
            message : "project deleted succesfully!"
        })
    }
    catch(error){
        next(error)
    }
}