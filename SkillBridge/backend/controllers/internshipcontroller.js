
const Internship = require('../models/internship');
const Company = require('../models/company');

const createInternship = async (req, res) => {
    try {
        const {
            title,
            description,
            skillsRequired,
            duration,
            stipend,
            location,
            workMode
        } = req.body;

        const company = await Company.findOne({
            user: req.user.id
        });

        if (!company) {
            return res.status(404).json({
                message: "Company profile not found"
            });
        }

        const internship = await Internship.create({
            title,
            description,
            skillsRequired,
            duration,
            stipend,
            location,
            workMode,
            company: company._id
        });

        res.status(201).json({
            message: "Internship created successfully",
            internship
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

const getAllInternships = async (req, res) => {
    try {
        const internships = await Internship.find()
            .populate('company', 'companyName location website');

        res.status(200).json({
            message: "Internships fetched successfully",
            count: internships.length,
            internships
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


const getSingleInternship = async (req, res) => {
    try {
        const internship = await Internship.findById(req.params.id)
            .populate('company', 'companyName location website description');

        if (!internship) {
            return res.status(404).json({
                message: "Internship not found"
            });
        }

        res.status(200).json({
            message: "Internship fetched successfully",
            internship
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};



const updateInternship = async (req, res) => {
    try {
        const {
            title,
            description,
            skillsRequired,
            duration,
            stipend,
            location,
            workMode
        } = req.body;

        const internship = await Internship.findOneAndUpdate(
            {
                _id: req.params.id,
                company: await Company.findOne({ user: req.user.id }).then(company => company?._id)
            },
            {
                title,
                description,
                skillsRequired,
                duration,
                stipend,
                location,
                workMode
            },
            {
                returnDocument: 'after',
                runValidators: true
            }
        );

        if (!internship) {
            return res.status(404).json({
                message: "Internship not found or you are not authorized"
            });
        }

        res.status(200).json({
            message: "Internship updated successfully",
            internship
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


const deleteInternship = async (req, res) => {
    try {
        const company = await Company.findOne({
            user: req.user.id
        });

        if (!company) {
            return res.status(404).json({
                message: "Company profile not found"
            });
        }

        const internship = await Internship.findOneAndDelete({
            _id: req.params.id,
            company: company._id
        });

        if (!internship) {
            return res.status(404).json({
                message: "Internship not found or you are not authorized"
            });
        }

        res.status(200).json({
            message: "Internship deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};



module.exports = { createInternship,getAllInternships,getSingleInternship,updateInternship,deleteInternship };
