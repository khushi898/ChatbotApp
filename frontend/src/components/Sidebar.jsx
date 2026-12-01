import { useState } from "react";
import API from "../api";

function Sidebar({chats,chatId,openChat,newChat,loadChats}){
    const[editingId,setEditingId]=useState(null);
    const[editTitle,setEditTitle]=useState("");

//start renaming  
const startEdit=(chat)=>{
    setEditingId(chat._id);
    setEditTitle(chat._title);
}

//save new title   put /apichats/:id   
const saveEdit=async(id)=>{
    if(!editTitle.trim()) return;
    try{
        await API.put(`/chats/${id}`,{title:editTitle});
        setEditingId(null);
        loadChats();
    }
    catch(err){
        alert(err.response?.data?.message || "Rename failed");

    }
}
//delete  chat delete /api/chats/:id  
const deleteChat=async(id)=>{
    if(!window.confirm("Delete this Chat?")) return;
    try{
        await API.delete(`/chats/${id}`);
        if(id===chatId){
            newChat();
        }
        loadChats();
    }
    catch(err){
        alert(err.response?.data?.message || "Delete failed");
    }
}

return(
    <div className="sidebar">
        <button className="new-chat" onClick={newChat}>+ New Chat</button>
    
    <div className="chat-list">
        {chats.length===0 && <p className="no-chats">No chats yet</p>}

        {chats.map((chat)=>(
            <div 
              key={chat._id}
              className={`chat-item ${chat._id===chatId ? "active" : ""}`}
              >
                {editingId===chat._id ? (
                    <div className="edit-box">
                        <input 
                          value={editTitle}
                          onChange={(e)=>setEditTitle(e.target.value)}
                          onKeyDown={(e)=>
                            e.key==="Enter" && saveEdit(chat._id)}
                          
                        autoFocus
                    />
                <button onClick={()=>saveEdit(chat._id)}>✔</button>
                <button onClick={()=>setEditingId(null)}>✖</button>
                </div>):(
                    <>
                      <span className="chat-title" onClick={()=>openChat(chat._id)}>
                        {chat.title}
                        </span>
                        <div className="chat-actions">
                            <button onClick={()=>startEdit(chat)}
                            title="Rename">✎</button>
                            <button onClick={()=>deleteChat(chat._id)}
                            title="Delete">🗑️</button>
                        </div>
                   
                    </>
                
                )}
                </div>
        ))}
    </div>
    </div>
)
    
}
export default Sidebar;