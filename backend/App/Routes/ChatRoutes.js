const express=require("express");
const ChatController=require("../Controller/ChatController");

const ChatRoutes=express.Router();

ChatRoutes.post('/chat',ChatController.ChatSend);
ChatRoutes.get('/chats',ChatController.ChatViewAll);
ChatRoutes.get('/chats/:id',ChatController.ChatViewOne);
ChatRoutes.put('/chats/:id',ChatController.ChatUpdate);
ChatRoutes.delete('/chats/:id',ChatController.ChatDelete);

module.exports={ChatRoutes};