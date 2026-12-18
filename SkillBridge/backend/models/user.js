const mongoose=require('mongoose');

const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },

    role:{
        type:String,
        enum:['student','company','admin'],
        default:'student'
    },
    college: {
    type: String,
    default: ""
   },

 education: {
    type: String,
    default: ""
 },

skills: {
    type: [String],
    default: []
},

phone: {
    type: String,
    default: ""
},

resume: {
    type: String,
    default: ""
},

bio: {
    type: String,
    default: ""
},

},{timestamps:true});

const User=mongoose.model('User',userSchema);
module.exports=User;