const mongoose=require("mongoose");

const configdb=async()=>{
    try{
       await mongoose.connect(process.env.MONGODB_URL);
       console.log("Db connected");
    }
    catch(error){
        console.log(error.message);
        console.log("Db is disconnected");
    }
};
module.exports=configdb;