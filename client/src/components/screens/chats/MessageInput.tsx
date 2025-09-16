import React, { useState } from "react";
import { io, Socket } from "socket.io-client";
// import "./messageInput.css";

const socket: Socket = io("http://localhost:5000");

interface MessageInputProps {
  onSendMessage: (message: string) => void;
  conversationId: string;
}

const MessageInput: React.FC<MessageInputProps> = ({ onSendMessage, conversationId }) => {
  const [message, setMessage] = useState<string>("");

  const handleSend = () => {
    if (!message.trim()) return;
    onSendMessage(message);
    setMessage("");
    socket.emit("typing", { conversationId });
  };

  const handleTyping = () => {
    socket.emit("typing", { conversationId });
  };

  return (
    <div className="message-input">
      <input
        type="text"
        placeholder="Type a message..."
        value={message}
        onChange={(e) => {
          setMessage(e.target.value);
          handleTyping();
        }}
        onKeyDown={(e) => e.key === "Enter" && handleSend()}
      />
      <button onClick={handleSend}>Send</button>
    </div>
  );
};

export default MessageInput;
