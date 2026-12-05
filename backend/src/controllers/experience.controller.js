
import mongoose from 'mongoose';
import { z } from 'zod';
import Experience from '../models/experience.model.js';

const dateField = z.preprocess(
    (value) => value === '' || value === null ? null : value,
    z.coerce.date().nullable()
);

const experienceSchema = z.object({
    position: z.string().trim().min(2).max(100),

    company: z.string().trim().min(2).max(100),

    employmentType: z.enum([
        'Full-time',
        'Part-time',
        'Contract',
        'Internship',
        'Freelance'
    ]).default('Full-time'),

    location: z.string().trim().max(100).default(''),

    startDate: z.coerce.date(),

    endDate: dateField.default(null),

    isCurrent: z.boolean().default(false),

    description: z.string().trim().min(10).max(2000),

    responsibilities: z.array(
        z.string().trim().min(2).max(300)
    ).default([]),

    technologies: z.array(
        z.string().trim().min(1)
    ).default([]),

    sortOrder: z.coerce.number().min(0).default(0),

    isPublished: z.boolean().default(true)
});

const updateExperienceSchema = experienceSchema.partial();

const isValidObjectId = (id) =>
    mongoose.Types.ObjectId.isValid(id);

const validateDates = (startDate, endDate, isCurrent) => {
    if (isCurrent && endDate) {
        return 'Current experience cannot have an end date';
    }

    if (endDate && startDate && endDate < startDate) {
        return 'End date cannot be before start date';
    }

    return null;
};


// Public: Get published experiences
export const getExperience = async (req, res, next) => {
    try {
        const experience = await Experience.find({
            isPublished: true
        })
            .sort({
                isCurrent: -1,
                startDate: -1,
                sortOrder: 1
            })
            .lean();

        return res.status(200).json({
            success: true,
            message: 'Experience fetched successfully',
            count: experience.length,
            data: experience
        });

    } catch (error) {
        next(error);
    }
};


// Admin: Get all experiences
export const getAllExperience = async (req, res, next) => {
    try {
        const experience = await Experience.find()
            .sort({
                isCurrent: -1,
                startDate: -1,
                sortOrder: 1
            });

        return res.status(200).json({
            success: true,
            message: 'Experience fetched successfully',
            count: experience.length,
            data: experience
        });

    } catch (error) {
        next(error);
    }
};


// Admin: Create experience
export const createExperience = async (req, res, next) => {
    try {
        const validation = experienceSchema.safeParse(req.body);

        if (!validation.success) {
            return res.status(400).json({
                success: false,
                message: 'Invalid experience data',
                errors: validation.error.flatten().fieldErrors
            });
        }

        const data = validation.data;

        if (data.isCurrent) {
            data.endDate = null;
        }

        const dateError = validateDates(
            data.startDate,
            data.endDate,
            data.isCurrent
        );

        if (dateError) {
            return res.status(400).json({
                success: false,
                message: dateError
            });
        }

        const experience = await Experience.create(data);

        return res.status(201).json({
            success: true,
            message: 'Experience created successfully!',
            data: experience
        });

    } catch (error) {
        next(error);
    }
};


// Admin: Update experience
export const updateExp = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid experience ID'
            });
        }

        const result = updateExperienceSchema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                success: false,
                message: 'Invalid experience details',
                errors: result.error.flatten().fieldErrors
            });
        }

        if (Object.keys(result.data).length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Please provide at least one field to update'
            });
        }

        const existingExperience = await Experience.findById(id);

        if (!existingExperience) {
            return res.status(404).json({
                success: false,
                message: 'Experience not found'
            });
        }

        const updatePayload = { ...result.data };

        if (updatePayload.isCurrent === true) {
            updatePayload.endDate = null;
        }

        // Merge existing data with updated fields for date validation.
        const mergedData = {
            ...existingExperience.toObject(),
            ...updatePayload
        };

        const dateError = validateDates(
            mergedData.startDate,
            mergedData.endDate,
            mergedData.isCurrent
        );

        if (dateError) {
            return res.status(400).json({
                success: false,
                message: dateError
            });
        }

        const experience = await Experience.findByIdAndUpdate(
            id,
            { $set: updatePayload },
            {
                new: true,
                runValidators: true
            }
        );

        return res.status(200).json({
            success: true,
            message: 'Experience updated successfully',
            data: experience
        });

    } catch (error) {
        next(error);
    }
};


// Admin: Delete experience
export const deleteExperience = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid experience ID'
            });
        }

        const experience = await Experience.findByIdAndDelete(id);

        if (!experience) {
            return res.status(404).json({
                success: false,
                message: 'Experience not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Experience deleted successfully'
        });

    } catch (error) {
        next(error);
    }
};
