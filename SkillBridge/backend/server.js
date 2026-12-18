const express=require('express');
const app=express();
app.use(express.json());
const cors=require('cors');
app.use(cors());

const connectDB=require('./config/db');
const authroute=require('./routes/authroute');
const profileRoute = require('./routes/profileroute');
const companyRoute = require('./routes/companyroute');
const internshipRoute = require('./routes/internshiproute');

app.use('/api/auth',authroute);
app.use('/api', profileRoute);
app.use('/api/company', companyRoute);
app.use('/api/internship', internshipRoute);
app.get('/',(req,res)=>{
    res.send("Welcome to skilllbridge")

})






const PORT=process.env.PORT||5000;

const startServer=async()=>{
    try{
        await connectDB();
        app.listen(PORT,()=>{
            console.log(`Server is running on port ${PORT}`)
        });
    } catch(error){
        console.log("Server failed to start");
    }
}

startServer();