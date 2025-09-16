import React from 'react';
// import './StreaksAndBadges.css';

interface StreaksAndBadgesProps {
  streaks: number;
  badges: number;
  badgeEarned?: boolean; // optional: if you want to trigger a special animation when a badge is earned
}

const StreaksAndBadges: React.FC<StreaksAndBadgesProps> = ({ streaks, badges, badgeEarned = false }) => {
  return (
    <div className="streaks-and-badges">
      <div className="streak-display">
        <span className="streak-icon">🔥</span>
        <span className="streak-count">{streaks}</span>
      </div>
      <div className={`badge-display ${badgeEarned ? 'badge-earned' : ''}`}>
        <span className="badge-icon">🏅</span>
        <span className="badge-count">{badges}</span>
      </div>
    </div>
  );
};

export default StreaksAndBadges;
