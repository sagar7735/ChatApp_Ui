import React from "react";
import chats from "../data/chats";

const ChatList = () => {
  return (
    <div className="p-4 max-w-md mx-auto bg-white shadow-md rounded-lg">
      <h2 className="text-xl font-bold mb-4">Chats</h2>
      <div className="h-[500px] overflow-y-auto space-y-3">
        {chats.map((chat) => (
          <div
            key={chat.id}
            className="flex justify-between items-center p-3 border rounded-md hover:bg-gray-100"
          >
            <div>
              <h3 className="font-semibold">{chat.name}</h3>
              <p className="text-sm text-gray-600">{chat.lastMessage}</p>
            </div>
            <span className="text-xs text-gray-400">{chat.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChatList;
