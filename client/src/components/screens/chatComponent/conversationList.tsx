import React, { useState, useEffect } from 'react';
import api from '../../../api';
import './conversationList.css';

interface Message {
  sender: string;
  content: string;
  timestamp: string;
}

interface Participant {
  _id: string;
  username: string;
  avatar?: string;
}

interface Conversation {
  _id: string;
  participants: Participant[];
  updatedAt: string;
  messages: Message[];
}

interface ConversationListProps {
  onSelectConversation: (conversationId: string) => void;
  activeConversationId: string | null;
}

const ConversationList: React.FC<ConversationListProps> = ({ onSelectConversation, activeConversationId }) => {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchConversations = async () => {
      try {
        const response = await api.get('/conversations');
        setConversations(response.data);
      } catch (err: any) {
        setError(err.response?.data?.error || 'Error fetching conversations.');
      }
    };

    fetchConversations();
  }, []);

  return (
    <div className="conversation-list">
      <h2>Your Conversations</h2>
      {error && <p className="error">{error}</p>}
      <ul>
        {conversations.map((conv) => {
          const friend = conv.participants.find((p) => p._id !== localStorage.getItem('userId'));
          const lastMessage = conv.messages.length > 0 ? conv.messages[conv.messages.length - 1] : null;
          
          return (
            <li
              key={conv._id}
              onClick={() => onSelectConversation(conv._id)}
              className={activeConversationId === conv._id ? 'active-chat' : ''}
            >
              <div className="conversation-info">
                {friend && (
                  <>
                    <div className="avatar-container">
                      {friend.avatar ? (
                        <img src={friend.avatar} alt={friend.username} className="avatar" />
                      ) : (
                        <div className="placeholder-avatar">
                          {friend.username.charAt(0).toUpperCase()}
                        </div>
                      )}
                    </div>
                    <div className="conversation-details">
                      <div className="header-row">
                        <span className="friend-name">{friend.username.charAt(0).toUpperCase() + friend.username.slice(1)}</span>
                        {lastMessage && (
                          <span className="message-time">
                            {new Date(lastMessage.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        )}
                      </div>
                      <div className="message-preview">
                        {lastMessage ? (
                          <span>
                            {lastMessage.content.length > 30 ? lastMessage.content.substring(0, 30) + '...' : lastMessage.content}
                          </span>
                        ) : (
                          <span className="no-message">No messages yet.</span>
                        )}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default ConversationList;
