import Router from "express";
import { sendMessage } from "../controllers/contact.controller.js";
import rateLimit from 'express-rate-limit';

const router = Router();

// Limit repeated contact submissions
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many messages submitted. Please try again later.'
  }
});

router.post('/', contactLimiter, sendMessage);

export default router;