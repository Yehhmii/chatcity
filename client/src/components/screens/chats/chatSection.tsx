import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { io, Socket } from "socket.io-client";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import "./chatSection.css";

// Define TypeScript interfaces
interface ChatSectionProps {
  conversationId: string | null;
  currentUserId: string;
}

interface Message {
  _id: string;
  sender: string;
  content: string;
  conversationId: string;
  timestamp: string;
}

const socket: Socket = io("http://localhost:5000"); // Connect to backend WebSocket

const ChatSection: React.FC<ChatSectionProps> = ({ conversationId, currentUserId }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // 📌 Fetch previous messages when conversation changes
  useEffect(() => {
    if (!conversationId) return;

    const fetchMessages = async () => {
      try {
        const { data } = await axios.get<{ messages: Message[] }>(`/messages/${conversationId}/messages`);
        setMessages(data.messages);
      } catch (error) {
        console.error("Error fetching messages:", error);
      }
    };

    fetchMessages();

    // Join the conversation room
    socket.emit("joinConversation", conversationId);

    // Listen for new messages
    socket.on("newMessage", (newMessage: Message) => {
      setMessages((prevMessages) => [...prevMessages, newMessage]);
      scrollToBottom();
    });

    return () => {
      socket.off("newMessage");
    };
  }, [conversationId]);

  // 📌 Send message function
  const handleSendMessage = async (messageContent: string) => {
    if (!messageContent.trim() || !conversationId) return;

    const newMessage: Message = {
      _id: Math.random().toString(), // Temporary ID for UI
      sender: currentUserId,
      content: messageContent,
      conversationId,
      timestamp: new Date().toISOString(),
    };

    setMessages((prevMessages) => [...prevMessages, newMessage]); // Optimistic UI update
    scrollToBottom();

    try {
      await axios.post("/messages/send", newMessage);
      socket.emit("send_message", newMessage);
    } catch (error) {
      console.error("Failed to send message:", error);
    }
  };

  // 📌 Auto-scroll function
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // 📌 Typing indicator effect
  useEffect(() => {
    socket.on("typing", () => setIsTyping(true));
    setTimeout(() => setIsTyping(false), 2000); // Hide after 2s

    return () => {
      socket.off("typing");
    };
  }, []);

  return (
    <div className="chat-container">
      <MessageList messages={messages} currentUserId={currentUserId} />
      {isTyping && <div className="typing-indicator">Typing...</div>}
      <MessageInput onSendMessage={handleSendMessage} conversationId={conversationId!} />
      <div ref={messagesEndRef} />
    </div>
  );
};

export default ChatSection;
