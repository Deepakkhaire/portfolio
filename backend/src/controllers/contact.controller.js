import { z } from "zod"
import Contact from "../models/contact.modal.js";

const contactSchema = z.object({
    name: z.string().min(2).max(30),
    email: z.string().email().trim().max(150),
    subject: z.string().min(2).max(150),
    message: z.string().min(10).max(2000)
})

export const sendMessage = async (req, res, next) => {
    try {
        const result = contactSchema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                success: false,
                message: "Invalid contact details!",
                errors: result.error.flatten().fieldErrors
            })
        }
        await Contact.create(result.data)
        return res.status(201).json({
            success: true,
            message: "we have received your message, will connect you shortly!"
        })
    }
    catch (error) {
        next(error)
    }
}