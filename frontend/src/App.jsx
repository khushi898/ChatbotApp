import { useState ,useEffect} from "react";
import ChatWindow from "./components/ChatWindow";
import Sidebar from "./components/Sidebar";
import API from "./api";
import "./App.css";

function App(){
  const[chatId,setChatId]=useState(null);
  const[messages,setMessages]=useState([]);
  const[chats,setChats]=useState([]);

  //get /api/chats   
  const loadChats=async()=>{
    try{
      let res=await API.get("/chats");
      setChats(res.data.data);
    }
    catch(err){
      console.log(err.message);
    }
  }
  //load the list of sidebar when the page open  
  useEffect(()=>{
    loadChats();
  },[]);

  //get  /api/chats/:id  open an old chat  
  const openChat=async(id)=>{
    try{
      let res=await API.get(`/chats/${id}`);
      setChatId(id);
      setMessages(res.data.data.messages);
    }
    catch(err){
      alert(err.response?.data?.message || "Failed to load chat");
    }
  }

  
  // clear the screen for new one  
  const newChat=()=>{
    setChatId(null);
    setMessages([]);
  }

  return(
    <div className="app">
      <Sidebar
       chats={chats}
        chatId={chatId}
        openChat={openChat}
        newChat={newChat}
        loadChats={loadChats}
        />
      <ChatWindow
        chatId={chatId}
        setChatId={setChatId}
        messages={messages}
        setMessages={setMessages}
        loadChats={loadChats}
      />
    </div>
  )
}
export default App;