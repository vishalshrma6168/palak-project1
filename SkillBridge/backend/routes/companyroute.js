const express=require('express');
const router=express.Router();

const authMiddleware=require('../middleware/authmiddleware');
const {createCompanyProfile,getCompanyProfile, updateCompanyProfile} = require('../controllers/companycontroller');

router.post('/profile',authMiddleware,createCompanyProfile,);

router.get('/profile',authMiddleware,getCompanyProfile)

router.put('/profile',authMiddleware,updateCompanyProfile);

module.exports=router;