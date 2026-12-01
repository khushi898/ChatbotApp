# 🤖 ChatbotApp — Full-Stack AI Chatbot

A full-stack AI chatbot built with the **MERN stack** and the **Groq API**.
Users can chat with an AI assistant, keep multiple conversations, and rename or delete them.
AI replies are rendered in **Markdown** (headings, lists, code blocks and tables).

---

## ✨ Features

- 💬 Chat with an AI assistant (Groq — `openai/gpt-oss-20b`)
- 🧠 Conversation memory — the AI remembers earlier messages in the same chat
- 📝 Markdown rendering for AI replies, including tables and code blocks
- 📂 Sidebar with all saved chats
- ➕ Start a new chat
- ✏️ Rename a chat
- 🗑️ Delete a chat
- 💾 All chats saved in MongoDB, so they're still there after a refresh

---

## 🛠️ Tech Stack

**Frontend**
- React (Vite)
- Axios
- react-markdown + remark-gfm

**Backend**
- Node.js + Express
- MongoDB Atlas + Mongoose
- Groq SDK
- dotenv, cors

---

## 📁 Project Structure

```
ChatbotApp/
├── backend/
│   ├── App/
│   │   ├── Controller/
│   │   │   └── ChatController.js
│   │   ├── db/
│   │   │   └── config.js
│   │   ├── Model/
│   │   │   └── Chat.js
│   │   └── Routes/
│   │       └── ChatRoutes.js
│   ├── .env
│   └── server.js
│
└── frontend/
    └── src/
        ├── components/
        │   ├── ChatWindow.jsx
        │   └── Sidebar.jsx
        ├── api.js
        ├── App.jsx
        └── App.css
```

---

## 🔌 API Endpoints

Base URL: `http://localhost:8000/api`

| Method | Endpoint      | Description                                   |
|--------|---------------|-----------------------------------------------|
| POST   | `/chat`       | Send a message (starts a new chat or continues one) |
| GET    | `/chats`      | Get all chats (titles only, for the sidebar)  |
| GET    | `/chats/:id`  | Get one chat with all its messages            |
| PUT    | `/chats/:id`  | Rename a chat                                 |
| DELETE | `/chats/:id`  | Delete a chat                                 |

**Example — send a message**

```json
POST /api/chat
{
  "chatId": "optional — leave out to start a new chat",
  "message": "What is React?"
}
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/khushi898/ChatbotApp.git
cd ChatbotApp
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/`:

```
PORT=8000
MONGODB_URL=your_mongodb_connection_string
GROQ_API_KEY=your_groq_api_key
```

Start the server:

```bash
nodemon server.js
```

### 3. Set up the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

---

## 🔑 Getting API Keys

- **MongoDB:** create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas)
- **Groq:** get a free API key at [console.groq.com](https://console.groq.com)

---

## 👩‍💻 Author

**Khushi Patel**
Full Stack + AI Engineering — Cohort 10