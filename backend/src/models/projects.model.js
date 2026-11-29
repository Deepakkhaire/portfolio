import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({

  title: {
    type: String,
    required: true,
    trim: true
  },

  description: {
    type: String,
    required: true
  },

  image: {
    type: String,
    default: ''
  },

  technologies: {
    type: [String],
    default: []
  },

  githubUrl: {
    type: String,
    default: ''
  },

  liveUrl: {
    type: String,
    default: ''
  },

  featured: {
    type: Boolean,
    default: false
  },

  isPublished: {
    type: Boolean,
    default: true
  }

}, {
  timestamps: true
});

const Project = mongoose.model('Project', projectSchema);

export default Project;