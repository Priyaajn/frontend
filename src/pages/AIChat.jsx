import React, { useState } from "react";
import axios from "axios";

const AIChat = () => {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = async () => {
    if (!input) return;

    const userMessage = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);

    try {
      const res = await axios.post(
        "https://backend-6z41.onrender.com",
        {
          message: input,
        }
      );

      const aiMessage = { sender: "ai", text: res.data.reply };

      setMessages((prev) => [...prev, aiMessage]);
      setInput("");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="p-5 max-w-xl mx-auto">
      <h2 className="text-xl font-bold mb-4">AI Doctor Assistant</h2>

      <div className="border p-3 h-80 overflow-y-auto mb-3">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`mb-2 ${
              msg.sender === "user" ? "text-right" : "text-left"
            }`}
          >
            <span
              className={`inline-block p-2 rounded ${
                msg.sender === "user"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200"
              }`}
            >
              {msg.text}
            </span>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter symptoms..."
          className="border p-2 flex-1"
        />
        <button
          onClick={sendMessage}
          className="bg-blue-500 text-white px-4"
        >
          Send
        </button>
      </div>

      <p className="text-red-500 text-sm mt-2">
        ⚠️ AI advice only. Please consult a real doctor.
      </p>
    </div>
  );
};

export default AIChat;