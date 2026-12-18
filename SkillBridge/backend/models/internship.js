
const mongoose = require('mongoose');

const internshipSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    skillsRequired: {
        type: [String],
        required: true
    },

    duration: {
        type: String,
        required: true
    },

    stipend: {
        type: Number,
        default: 0
    },

    location: {
        type: String,
        default: ""
    },

    workMode: {
        type: String,
        enum: ['remote', 'onsite', 'hybrid'],
        default: 'remote'
    },

    company: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Company',
        required: true
    }

}, { timestamps: true });

const Internship = mongoose.model('Internship', internshipSchema);

module.exports = Internship;
