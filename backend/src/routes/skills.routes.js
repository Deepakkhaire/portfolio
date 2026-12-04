import { Router } from "express";
import { getAdminSkills, getSkills, updateSkill, deleteSkills, createSkills,  } from "../controllers/skills.controller.js";
import { verifyAdmin } from "./../middleware/auth.middleware.js"
const router = Router()

router.get('/', getSkills)

router.get('/admin', verifyAdmin, getAdminSkills)
router.post('/', verifyAdmin, createSkills)
router.put('/:id', verifyAdmin, updateSkill)
router.delete('/:id', verifyAdmin, deleteSkills)

export default router