const User = require('../models/user');

const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "Profile fetched successfully",
            user: user
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

// Update Profile

const updateProfile = async (req, res) => {
    try {
        const {
            name,
            college,
            education,
            skills,
            phone,
            resume,
            bio
        } = req.body;

        const user = await User.findByIdAndUpdate(
            req.user.id,
            {
                name,
                college,
                education,
                skills,
                phone,
                resume,
                bio
            },
            {
                returnDocument: 'after',
               runValidators: true
            }
        ).select('-password');

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "Profile updated successfully",
            user: user
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

module.exports = { getProfile, updateProfile };