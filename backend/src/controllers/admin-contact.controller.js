import mongoose from "mongoose";
import Contact from "../models/contact.modal.js";
import { success } from "zod";

// get all messages
export const getAllMessage = async (req, res, next)=>{
    try{
        const page = Math.max(1, Number(req.query.page || 1));
        const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 10));

        const filter = {}

        if(req.query.status == 'unread'){
            filter.isRead = false;
        }else if(req.query.status == 'unread'){
            filter.isRead = true;
        }

        const [messages, total, unreadCount] = await Promise.all([
            Contact.find(filter).sort({createdAt : -1}).skip((page - 1) * limit)
            .limit(limit),
            Contact.countDocuments(filter),
            Contact.countDocuments({isRead : false})
        ]);

        return res.status(200).json({
            success : true,
            data : messages,
            pagination : {
                total,
                page,
                limit,
                totalPages : Math.ceil(total / limit)
            },
            unreadCount
        })
    }
    catch(error){
        next(error)
    }
}

// mark as read messages
export const markAsReadMessage = async (req, res, next)=>{
    try{
        const {id} = req.params.id;

        if(!mongoose.isValidObjectId(id)){
            return res.status(400).json({
                success : false,
                message : "Invalid message id!"
            })
        }

        const message = await Contact.findByIdAndUpdate(id, {isRead : true}, {new : true,  runValidators : true});

        if(!message){
            return res.status(404).json({
                success : false,
                message :"Messages are not found!"
            })
        }

        return res.status(200).json({
            success : true,
            message : "message mark as read",
            data : message
        })
    }
    catch(error){
        next(error)
    }
}

// delete message

export const deleteMessage = async (req, res, next)=>{
    try{
        const id = req.params.id;
        if(!mongoose.isValidObjectId(id)){
            return res.status(400).json({
                success : false,
                message : "invalid message id"
            })
        }
        const message = await Contact.findByIdAndDelete(id);

        if(!message){
            return res.status(404).json({
                success : false,
                message : "Message not found!"
            })
        }

        return res.status(200).json({
            success : true,
            message : "Message deleted succesfully!"
        })
    }
    catch(error){
        next(error)
    }
}