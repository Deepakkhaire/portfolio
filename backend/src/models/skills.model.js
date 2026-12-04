
import mongoose, { Schema } from "mongoose";

const skillSchema = new Schema({
    name : {
        type : String,
        required : [true, 'Skills name is required'],
        maxlength : 50,
        trim : true
    },
    category :{
        type : String,
        required : [true, 'Skills category is required'],
        enum : ['Frontend', 'Backend', 'Database', 'Tools']
    },
    level :{
        type : Number,
        min : 0,
        max : 100,
        default : 70,
        required : true
    },
    sortOrder : {
        type : Number,
        default : 0
    },
    isPublished : {
        type : Boolean,
        default : true
    }
},{
    timestamps : true
})

const skills = mongoose.model('skill', skillSchema);
export default skills