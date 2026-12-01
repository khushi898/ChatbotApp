const express=require("express");
const dotenv=require("dotenv");
const configdb=require("./App/db/config");
dotenv.config();
const cors=require("cors");
const {ChatRoutes} =require("./App/Routes/ChatRoutes");


const app=express();
app.use(express.json());
app.use(cors());

app.use("/api",ChatRoutes);


app.get("/",(req ,res)=>{
    res.send("Server is started!");
});
configdb();

const PORT=process.env.PORT || 8000;
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});
