import React, { useState, useRef, useEffect } from "react";
import axios from "axios";

const AIAssistant = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef(null);

  // Fetch chat history
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await axios.get(
          "http://localhost:4000/api/ai/history?userId=guest"
        );

        const formatted = res.data.flatMap((chat) => [
          { sender: "user", text: chat.message },
          { sender: "ai", text: chat.response }
        ]);

        setMessages(formatted);
      } catch (err) {
        console.log("History error:", err);
      }
    };

    fetchHistory();
  }, []);

  // Auto scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:4000/api/ai/chat",
        {
          message: input,
          userId: "guest" // IMPORTANT
        }
      );

      const aiMsg = {
        sender: "ai",
        text: res.data.reply || "No response from AI"
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.log("Chat error:", err);

      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: "went wrong. Try again." }
      ]);
    }

    setLoading(false);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition"
      >
        💬
      </button>

      {/* Chat Window */}
      {open && (
        <div className="fixed bottom-20 right-6 w-96 h-[500px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border">

          {/* Header */}
          <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-4 flex justify-between items-center">
            <span className="font-semibold">AI Doctor Assistant</span>
            <button onClick={() => setOpen(false)}>✖</button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto bg-gray-50">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`mb-3 flex ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`px-4 py-2 rounded-2xl max-w-[75%] text-sm shadow ${
                    msg.sender === "user"
                      ? "bg-blue-500 text-white"
                      : "bg-white"
                  }`}
                >
                  {msg.text}

                  {/* Timestamp */}
                  <div className="text-[10px] text-gray-400 mt-1">
                    {new Date().toLocaleTimeString()}
                  </div>
                </div>
              </div>
            ))}

            {/* Typing Animation */}
            {loading && (
              <div className="flex justify-start mb-2">
                <div className="bg-white px-4 py-2 rounded-2xl shadow text-sm">
                  <span className="animate-pulse">Typing...</span>
                </div>
              </div>
            )}

            <div ref={bottomRef}></div>
          </div>

          {/* Input */}
          <div className="p-3 border-t flex gap-2 bg-white">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Describe your symptoms..."
              className="flex-1 px-3 py-2 border rounded-full outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              onClick={sendMessage}
              className="bg-blue-500 text-white px-4 rounded-full hover:bg-blue-600 transition"
            >
              ➤
            </button>
          </div>

          {/* Footer */}
          <p className="text-xs text-center text-gray-400 pb-2">
            AI advice only. Consult a doctor.
          </p>
        </div>
      )}
    </>
  );
};

export default AIAssistant;

