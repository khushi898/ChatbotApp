import { useState,useEffect,useRef } from "react";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import API from "../api";

function ChatWindow({chatId,setChatId,messages,setMessages,loadChats}){
    const [input,setInput]=useState("");
    const[loading,setLoading]=useState(false);
    const[error,setError]=useState("");
    const bottomRef=useRef(null);

    //auto scroll  to the newest msg    
    useEffect(()=>{
        bottomRef.current?.scrollIntoView({behavior:"smooth"});
    } , [messages,loading]);

    const handleSend=async(e)=>{
        e.preventDefault();
        if(!input.trim() || loading) return;
        
        let text=input;
        setInput("");
        setError("");

        // show the users msg straight away   
        setMessages(prev=>[...prev,{role:"user",content:text}]);
        setLoading(true);
        try{
            let res=await API.post("/chat",{
                chatId:chatId,
                message:text
            });
            setChatId(res.data.chatId);
            setMessages(prev=>[...prev,{role:"assistant",content:res.data.answer}]);
            loadChats();

        }
        catch(err){
            setError(err.response?.data?.message || "Something went wrong");
        }
        finally{
            setLoading(false);
        }
    }
    return(

        <div className="chat-window">
            <div className="messages">
                {messages.length===0 && (
                    <div className="empty">
                        <h2>How can I help you today?</h2>
                        </div>
                )}
                {messages.map((msg,index)=>(
                    <div key={index} className={`message ${msg.role}`}>
                        {msg.role==="assistant" ? (
                            <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                {msg.content}
                                </ReactMarkdown>
                        ):(
                            <p>{msg.content}</p>
                        )}
                        </div>
                ))}
                {loading && <div className="message assistant typing">Thinking...</div>}
                {error && <div className="error">{error}</div>}

                <div ref={bottomRef}></div>
                </div>
                <form className="input-box" onSubmit={handleSend}>
                    <input 
                      type="text"
                      placeholder="Type your message..."
                      value={input}
                      onChange={(e)=>setInput(e.target.value)}
                      />
                      <button type="submit" disabled={loading}>Send</button>
                </form>
                
            </div>
    )
}
    export default ChatWindow;