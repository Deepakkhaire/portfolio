import { Router } from "express"
import { getExperience, getAllExperience, createExperience, updateExp, deleteExperience } from "../controllers/experience.controller.js"
import { verifyAdmin} from "../middleware/auth.middleware.js"
const router = Router()

router.get('/', getExperience);

router.get('/admin', verifyAdmin, getAllExperience);
router.post('/', verifyAdmin, createExperience);
router.put('/:id', verifyAdmin, updateExp);
router.delete('/:id', verifyAdmin, deleteExperience);

export default router