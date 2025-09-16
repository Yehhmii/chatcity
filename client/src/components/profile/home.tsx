import React, { useState } from 'react';
import './home.css';
import LeftNavigation from './leftnavigation';
import ChatsScreen from '../screens/chatScreen';
import LeaderboardScreen from '../screens/leaderboardScreen';
import IncognitoScreen from '../screens/incognitoScreen';
import MotivationScreen from '../screens/motivationScreen';
import ProfileScreen from '../screens/profileScreen';
import SettingsScreen from '../screens/settingsScreen';
import ChatSection from '../screens/chats/chatSection';
import FriendRequest from '../screens/friendRequest';

const Home: React.FC = () => {
  const [activeScreen, setActiveScreen] = useState<string>('Chats');
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);

  const currentUserId = localStorage.getItem("userId") || "";
  // Removed localStorage logic

  const renderActiveScreen = () => {
    switch (activeScreen) {
      case 'Chats':
        return (
          <ChatsScreen
            onSelectConversation={setActiveConversationId}
            activeConversationId={activeConversationId}
          />
        );
      case 'FriendRequest':
        return <FriendRequest />;
      case 'Leaderboard':
        return <LeaderboardScreen />;
      case 'Incognito':
        return <IncognitoScreen />;
      case 'Motivation':
        return <MotivationScreen />;
      case 'Profile':
        return <ProfileScreen />;
      case 'Settings':
        return <SettingsScreen />;
      default:
        return <div>Welcome to the App</div>;
    }
  };

  return (
    <div className="containerBorders">
      <div className="gridContainer">
        <LeftNavigation onIconClick={setActiveScreen} activeScreen={activeScreen} />
        <div className="itemDisplay">{renderActiveScreen()}</div>
        <div className="chats">
          {activeConversationId ? (
            <ChatSection conversationId={activeConversationId} currentUserId={currentUserId} />
          ) : (
            <div className="no-chat-selected">
              {/* <p>Select a conversation to start chatting.</p> */}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
