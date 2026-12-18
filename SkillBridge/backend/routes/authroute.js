const express=require('express');
const router=express.Router();


const{registerUser,LoginUser}=require('../controllers/authcontrollers');



router.post('/register',registerUser);

router.post('/login', LoginUser);

module.exports=router;