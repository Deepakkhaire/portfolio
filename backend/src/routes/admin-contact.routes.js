import Router from "express"
import { getAllMessage, deleteMessage, markAsReadMessage } from "../controllers/admin-contact.controller.js"
import { verifyAdmin } from "../middleware/auth.middleware.js";

const router = Router();

router.use(verifyAdmin);

router.get('/', getAllMessage);
router.delete('/:id', deleteMessage);
router.patch('/:id/read', markAsReadMessage);

export default router;