import React, { useState } from 'react';
import { Socket } from 'socket.io-client';

interface ChatInputProps {
  conversationId: string;
  currentUserId: string;
  socket: Socket;
}

const ChatInput: React.FC<ChatInputProps> = ({ conversationId, currentUserId, socket }) => {
  const [message, setMessage] = useState<string>("");

  const sendMessage = async () => {
    if (!message.trim()) return;

    const messageData = {
      conversationId,
      sender: currentUserId,
      content: message,
      timestamp: new Date().toISOString()
    };

    socket.emit("sendMessage", messageData);
    setMessage("");
  };

  return (
    <div className="chat-input">
      <input
        type="text"
        placeholder="Type a message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
};

export default ChatInput;
