import React, { useState } from "react";

const NewChat = ({ onBack }) => {
  const [name, setName] = useState("");
  const [icebreaker, setIcebreaker] = useState("");

  const handleIcebreaker = () => {
    setIcebreaker(`👋 Hi ${name}, how’s your day going?`);
  };

  return (
    <div className="p-4 bg-white shadow-lg rounded-lg">
      <button
        onClick={onBack}
        className="mb-3 text-blue-600 hover:underline"
      >
        ⬅ Back
      </button>
      <h2 className="text-2xl font-bold mb-4">Start New Chat</h2>

      <input
        type="text"
        placeholder="Enter participant name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full border border-gray-300 rounded-lg p-2 mb-3 focus:ring-2 focus:ring-blue-400"
      />

      <button
        onClick={handleIcebreaker}
        className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition"
      >
        Generate Icebreaker
      </button>

      {icebreaker && (
        <p className="p-3 mt-3 bg-purple-50 text-purple-700 rounded">{icebreaker}</p>
      )}
    </div>
  );
};

export default NewChat;
