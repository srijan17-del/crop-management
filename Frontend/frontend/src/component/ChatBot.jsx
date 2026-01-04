import React, { useState, useEffect } from "react";
import "../css/ChatBot.css";

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isBotTyping, setIsBotTyping] = useState(false);

  const toggleChatBot = () => {
    setIsOpen(!isOpen);
  };

  const handleInputChange = (e) => setInput(e.target.value);

  // Handle message submission with typing animation for bot
  const handleSendMessage = () => {
    if (input.trim() === "") return;

    const userMessage = { text: input, sender: "user" };
    setMessages([...messages, userMessage]);
    setInput("");

    // Simulate bot typing and response
    setIsBotTyping(true);
    setTimeout(() => {
      const botMessage = { text: `You said: ${input}`, sender: "bot" };
      setMessages((prevMessages) => [...prevMessages, botMessage]);
      setIsBotTyping(false);
    }, 1500); // Bot typing time (1.5 seconds)
  };

  // Greet the user when the chat is opened
  useEffect(() => {
    if (isOpen) {
      const botMessage = {
        text: "Hello! How can I help you today?",
        sender: "bot",
      };
      setMessages([botMessage]);
    }
  }, [isOpen]);

  return (
    <div className={`chatbot-container ${isOpen ? "open" : ""}`}>
      <button className="chatbot-toggle-btn" onClick={toggleChatBot}>
        💬
      </button>

      {isOpen && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <h3>AgroConnect Assistant</h3>
            <button className="close-btn" onClick={toggleChatBot}>
              ✖
            </button>
          </div>
          <div className="chatbot-messages">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`message ${
                  message.sender === "user" ? "user-message" : "bot-message"
                }`}
              >
                {message.text}
              </div>
            ))}
            {isBotTyping && <div className="bot-typing">...</div>}
          </div>
          <div className="chatbot-input">
            <input
              type="text"
              placeholder="Type a message..."
              value={input}
              onChange={handleInputChange}
            />
            <button onClick={handleSendMessage}>Send</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatBot;
