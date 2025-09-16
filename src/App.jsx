import React, { useState } from "react";
import ChatList from "./components/ChatList";
import ChatWindow from "./components/ChatWindow";
import NewChat from "./components/NewChat";
import chatsData from "./data/chats";

const App = () => {
  const [currentScreen, setCurrentScreen] = useState("list");
  const [selectedChat, setSelectedChat] = useState(null);

  const handleSelectChat = (chat) => {
    setSelectedChat(chat);
    setCurrentScreen("chat");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {currentScreen === "list" && (
          <div>
            <ChatList chats={chatsData} onSelectChat={handleSelectChat} />
            <button
              onClick={() => setCurrentScreen("new")}
              className="w-full mt-4 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
            >
              ➕ New Chat
            </button>
          </div>
        )}
        {currentScreen === "chat" && (
          <ChatWindow chat={selectedChat} onBack={() => setCurrentScreen("list")} />
        )}
        {currentScreen === "new" && (
          <NewChat onBack={() => setCurrentScreen("list")} />
        )}
      </div>
    </div>
  );
};

export default App;
