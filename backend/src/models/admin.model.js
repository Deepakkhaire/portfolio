import mongoose, { Schema } from "mongoose";

const adminSchema = new Schema({
    name : {
        type : String,
        required : true,
        trim : true
    }, 
    email :{
        type : String,
        required : true,
        unique : true,
        lowercase : true,
        trim : true
    },
    passwordHash : {
        type : String,
        required : true,
        select : false
    },
    role : {
        type : String,
        enum : ['admin'],
        default : 'admin'
    }, 
    isActive : {
        type : Boolean,
        default : true
    }
},{ timestamps : true});

const Admin = mongoose.model('Admin', adminSchema);
export default Admin;