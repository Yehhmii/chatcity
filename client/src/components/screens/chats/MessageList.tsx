import React from "react";
// import "./messageList.css";

interface Message {
  _id: string;
  sender: string;
  content: string;
  conversationId: string;
  timestamp: string;
}

interface MessageListProps {
  messages: Message[];
  currentUserId: string;
}

const MessageList: React.FC<MessageListProps> = ({ messages, currentUserId }) => {
  return (
    <div className="message-list">
      {messages.map((msg) => (
        <div key={msg._id} className={`message ${msg.sender === currentUserId ? "own" : "other"}`}>
          <p>{msg.content}</p>
        </div>
      ))}
    </div>
  );
};

export default MessageList;
