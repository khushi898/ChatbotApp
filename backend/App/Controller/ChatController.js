const {ChatModel}=require("../Model/Chat");
const Groq=require("groq-sdk");

const client=new Groq({
    apiKey:process.env.GROQ_API_KEY
});

let ChatController={
    //POST  /api/chat  

    ChatSend: async(req ,res)=>{
        try{
            let {chatId,message}=req.body;

            if(!message){
                return res.status(400).json({
                    status:false,
                    message:"Please give a message"
                })
            }
            let chat;
            if(chatId){
                chat= await ChatModel.findById(chatId);
                if(!chat){
                    return res.status(404).json({
                        status:false,
                        message:"Chat not exist"
                    })
                }
        
            }else{
                chat=new ChatModel({
                    title:message.slice(0,30),
                    message:[]
                });
            }

            chat.messages.push({
                role:"user",
                content:message
            });

            let response=await client.chat.completions.create({
                model:'openai/gpt-oss-20b',
                messages:[
                    {
                        role:"system",
                        content:"You are a helpful AI chatbot. Format answers in Markdown."
                    },
                    ...chat.messages.map(item=>({
                        role:item.role,
                        content:item.content
                    }))
                ]
            });

            let answer=response.choices[0].message.content;
            chat.messages.push({
                role:"assistant",
                content:answer
            });
            await chat.save();
            res.status(201).json({
                status:true,
                chatId:chat._id,
                title:chat.title,
                answer:answer
            })

        }catch(error){
            console.log(error.message);
            res.status(500).json({
                status:false,
                message:"Internal server error",
                error:error.message
            })
        }
    },

    //  GET  /api/chats  

    ChatViewAll:async(req ,res)=>{
        try{ 
            let Data=await ChatModel.find()
            .select("title updatedAt")
            .sort({updatedAt:-1});

            res.status(200).json({
                status:true,
                data:Data
            })

        }
        catch(error){
            console.log(error.message);
            res.status(500).json({
                status:false,
                message:"Internal server error",
                error:error.message
            })
        }
    },

    //  GET  /api/chat/:id  
    ChatViewOne:async(req ,res)=>{
        try{ 
        let Data=await ChatModel.findById(req.params.id);
        if(!Data){
            return res.status(404).json({
                status:false,
                message:"Chat not exist"
            })
        }

        res.status(200).json({
            status:true,
            data:Data
        })

        }
        catch(error){
            console.log(error.message);
            res.status(500).json({
                status:false,
                message:"Internal server error",
                error:error.message
            })
        }

    },

    // PUT /api/chats/:id   
    ChatUpdate:async(req ,res)=>{
        try{
            let {title}=req.body;
            if(!title){
                return res.status(400).json({
                    status:false,
                    message:"Please give a title"
                })
            }

            let Updated=await ChatModel.findByIdAndUpdate(req.params.id,
                {title:title},
                {new:true}
            );
            if(!Updated){
                return res.status(404).json({
                    status:false,
                    message:"Chat not found"
                })
            }
            res.status(200).json({
                status:true,
                message:"Chat updated successfully",
                data:Updated
            })

        }
       catch(error){
        console.log(error.message);
        res.status(500).json({
            status:false,
            message:"Internal server error",
            error:error.message
        })
       }
    },
    //DELETE  /api/chats/:id   
    
    ChatDelete:async(req ,res)=>{
        try{
            let Dlt=await ChatModel.findByIdAndDelete(req.params.id);
            
            if(!Dlt){
                return res.status(404).json({
                    status:false,
                    message:"Chat not found"
                })
            }
            res.status(200).json({
                status:true,
                message:"Chat deleted successfully",
                data:Dlt
            })
        }
        catch(error){
            console.log(error.message);
            res.status(500).json({
                status:false,
                message:"Internal server error",
                error:error.message
            })
        }
    }
    
}
module.exports=ChatController;