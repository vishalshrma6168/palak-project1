const mongoose=require('mongoose');

const companySchema=new mongoose.Schema({


    user:{
        type:mongoose.Schema.Types.ObjectId,
       ref:'User',
       required:true
    },
    companyName:{
        type:String,
        required:true
    },

    email:{
        type:String,
        required:true
    },
    website:{
        type:String,
        default:""
    },
    location:{
        type:String,
        default:""
    },

    desciption:{
        type:String,
        default:""
    },

    industry:{
        type:String,
        default:""
    }
    
},{timestamps:true});

    const Company=mongoose.model('Company',companySchema);

    module.exports=Company;