
import { Router } from 'express';

import {
    getProjects,
    getAdminProjects,
    createProject,
    updateProject,
    deleteProject
} from '../controllers/project.controller.js';

import { verifyAdmin } from '../middleware/auth.middleware.js';

const router = Router();

// Public API
router.get('/', getProjects);

// Protected Admin APIs
router.get('/admin', verifyAdmin, getAdminProjects);
router.post('/', verifyAdmin, createProject);
router.put('/:id', verifyAdmin, updateProject);
router.delete('/:id', verifyAdmin, deleteProject);

export default router;
