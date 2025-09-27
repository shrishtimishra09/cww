import React from 'react';
import './warriorcard.css';

const WarriorCard = ({ name, image, bio, onChatClick, onQuizClick }) => {
  return (
    <div className="warrior-card">
      <img src={`/images/${image}`} alt={name} className="warrior-image" />
      <div className="warrior-content">
        <h2 className="warrior-name">{name}</h2>
        <p className="warrior-bio">{bio}</p>
        <div className="warrior-buttons">
          <button className="btn chat-btn" onClick={onChatClick}>💬 Chat</button>
          <button className="btn quiz-btn" onClick={onQuizClick}>⚔️ Quiz Me</button>
        </div>
      </div>
    </div>
  );
};

export default WarriorCard;
