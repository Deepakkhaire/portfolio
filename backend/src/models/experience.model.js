import mongoose, { Schema } from "mongoose";

const experienceScehma = new Schema({
    position: {
        type: String,
        required: [true, 'Position is required'],
        trim: true,
        maxlength: 150
    },
    company: {
        type: String,
        trim: true,
        required: [true, "Company is required"],
        maxlength: 200
    },
    employmentType: {
        type: String,
        enum: ['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship'],
        default: 'Full Time'
    },
    location: {
        type: String,
        trim: true,
        default: ''
    },
    startDate: {
        type: Date,
        required: [true, 'Start Date is required']
    },
    endDate: {
        type: Date,
        default: null
    },
    isCurrent: {
        type: Boolean,
        default: false
    },
    description: {
        type: String,
        required: [true, 'Description is required'],
        trim: true,
        maxlength: 5000
    },
    responsibilities: {
        type: [String],
        default: []
    },
    technologies: {
        type: [String],
        default: []
    },
    sortOrder: {
        type: Number,
        default: 0,
        min: 0
    },
    isPublished: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

experienceScehma.pre('validate', function () {
    if (this.isCurrent) {
        this.endDate = null
    }
    if (this.endDate && this.startDate && this.endDate < this.startDate) {
        this.invalidate('endDate', 'End Date can not be before start date')
    }
})

const Experience = mongoose.model('Experience', experienceScehma);

export default Experience;