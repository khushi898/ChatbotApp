const mongoose=require("mongoose");

let chatSchema=new mongoose.Schema({
    title:{
        type:String,
        default:"New Chat"
    },
    messages:[
        {
            role:{
                type:String,
                enum:["user","assistant"],
                required:true
            },
            content:{
                type:String,
                required:true
            }
        }
    ]
},{timestamps:true});

const ChatModel=mongoose.model("chat",chatSchema);
module.exports={ChatModel};