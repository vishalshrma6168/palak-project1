const Company = require('../models/company');
const User = require('../models/user');

// Create Company Profile
const createCompanyProfile = async (req, res) => {
    try {
        const {
            companyName,
            email,
            website,
            location,
            description,
            industry
        } = req.body;

        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        if (user.role !== 'company') {
            return res.status(403).json({
                message: "Only company users can create a company profile"
            });
        }

        const existingCompany = await Company.findOne({
            user: req.user.id
        });

        if (existingCompany) {
            return res.status(400).json({
                message: "Company profile already exists"
            });
        }

        const company = await Company.create({
            user: req.user.id,
            companyName,
            email,
            website,
            location,
            description,
            industry
        });

        res.status(201).json({
            message: "Company profile created successfully",
            company
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};



//get company profile
const getCompanyProfile=async(req,res)=>{
    try{
        const company=await Company.findOne({
            user: req.user.id
        });

        if(!company){
            return res.status(404).json({
                message:"Company profile not found"
            });
        }
        res.status(200).json({
            message:"Company profile fetched successfully",
            company
        });

    }catch(error){
        res.status(500).json({
            message:"Server error",
            error:error.message
        })
    }
}

//update company profile

const updateCompanyProfile =async(req,res)=>{
    try{
    const{
        companyName,
        email,
        website,
        location,
        description,
        industry,

    }=req.body

    const company=await Company.findOneAndUpdate(
        {user:req.user.id},
        {
            companyName,
            email,
            website,
            location,
            description,
            industry
        },
        {
            returnDocument:'after',
            runValidators:true
        }
    );

    if(!company){
        return res.status(404).json({
            message:"Company profile not found"
        });
    }

    res.status(200).json({
        message:"Company profile updated successfully",
        company
    });

    }catch(error){
        res.status(500).json({
           message:"Server error" ,
           error:error.message
        });
    }
};

module.exports = {createCompanyProfile,getCompanyProfile, updateCompanyProfile};