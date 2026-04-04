const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        iconURL: { type: String }
    }
);
const portfolioSchema = new mongoose.Schema({
    description: { type: String, required: true },
    profileImage: { type: String, required: true },
    cvUrl: { type: String },
    facebook: { type: String },
    linkedin: { type: String },
    github: { type: String },
    skills: [skillSchema]
}, {
    timestamps: true
});

export const PortfolioModel = mongoose.model('Portfolio', portfolioSchema);