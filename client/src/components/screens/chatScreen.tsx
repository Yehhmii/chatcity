import React from 'react';
import SearchComponent from './chatComponent/searchComponent';
import ConversationList from './chatComponent/conversationList';

interface ChatsScreenProps {
  onSelectConversation: (conversationId: string) => void;
  activeConversationId: string | null;
}

const ChatsScreen: React.FC<ChatsScreenProps> = ({ onSelectConversation, activeConversationId }) => {
  return (
    <div className="chats-container">
      <div className="conversation-list-section">
        <h2>Chats</h2>
        <SearchComponent />
        <ConversationList onSelectConversation={onSelectConversation} activeConversationId={activeConversationId} />
      </div>
    </div>
  );
};

export default ChatsScreen;
