import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import WarriorCard from '../components/WarriorCard';
import { signOut } from 'firebase/auth';
import { auth } from './firebase'; 
import '../pages/vanilla/WarriorSelect.css';
import './Profile'
const WarriorSelect = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isGuest = location.state?.guest === true;
  const [userName, setUserName] = useState('');
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const warriors = [
    {
      name: 'Rani Lakshmibai',
      image: 'laxmibai.jpg',
      bio: 'Rani Lakshmibai, the Queen of Jhansi, was a fearless leader and a symbol of resistance against British colonial rule during the 1857 rebellion.'
    },
    {
      name: 'Chhatrapati Shivaji',
      image: 'shivaji.jpg',
      bio: 'Founder of the Maratha Empire, Shivaji was a strategic military leader known for guerrilla warfare and fort architecture.'
    },
    {
      name: 'Maharana Pratap',
      image: 'pratap.jpg',
      bio: 'Known for his valor and resistance against Mughal dominance, Maharana Pratap is a legendary Rajput king of Mewar.'
    },
    {
      name: 'Subhas Chandra Bose',
      image: 'bose.jpg',
      bio: 'Leader of the Indian National Army (INA), Bose was a revolutionary who fought against British rule during World War II.'
    },
    {
      name: 'Bhagat Singh',
      image: 'bhagat.jpg',
      bio: 'A young freedom fighter, Bhagat Singh became a national hero after sacrificing his life to challenge British injustice.'
    },
    {
      name: 'Tatya Tope',
      image: 'tatya.jpg',
      bio: 'One of the key leaders of the 1857 revolt, Tatya Tope was a skilled general and close ally of Rani Lakshmibai.'
    },
    {
      name: 'Tipu Sultan',
      image: 'tipu.jpg',
      bio: 'The Tiger of Mysore, Tipu Sultan was known for his resistance against British expansion and his advanced military tactics.'
    },
    {
      name: 'Emperor Ashoka',
      image: 'ashoka.jpg',
      bio: 'Emperor Ashoka ruled the Maurya Dynasty in the 3rd century BCE. His edicts, inscribed on pillars, are considered among the earliest forms of written communication in India.'
    }
  ];
  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('userProfile'));
    if (isGuest) {
      setUserName('Guest');
    } else if (userData?.name) {
      setUserName(userData.name);
    } else {
      navigate('/login');
    }
  }, [navigate, isGuest]);
  const handleLogout = async () => {
    try {
      await signOut(auth);
      localStorage.removeItem('userProfile');
      navigate('/landing');
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };
  const handleHistory = () => {
    navigate('/history', { state: { guest: isGuest } });
  };

  return (
    <div className="warrior-select-page">
      <header className="top-nav fixed-nav">
        <div className="nav-left">
          <h2 className="brand-title">Chat with Warriors</h2>
        </div>
        <div className="nav-right">
          {!isGuest ? (
            <>
              <button onClick={handleHistory} className="btn nav-link-btn">🕰️ View History</button>
              <button onClick={() => navigate('/profile')} className="btn nav-link-btn">🎖️ Profile</button>
              <button onClick={handleLogout} className="btn logout-btn">Logout</button>
              <button onClick={() => navigate('/multiwarrior')} className="btn debate-btn">⚔️ Multi-Warrior Debate</button>
            </>
          ) : (
            <button onClick={() => navigate('/')} className="btn nav-link-btn">← Back</button>
          )}
        </div>
      </header>

      <div className="page-content">
        <h1 className="page-title">Welcome, {userName}! 👑</h1>
        <p className="instruction">Choose a warrior to begin your historical journey. 🌟</p>

        <div className="warrior-cards">
          {warriors.map((warrior) => (
            <WarriorCard
              key={warrior.name}
              name={warrior.name}
              image={warrior.image}
              bio={warrior.bio}
              onChatClick={() => {
                const encoded = encodeURIComponent(warrior.name);
                navigate(`/chat/${encoded}`, { state: { guest: isGuest } });
              }}
              onQuizClick={() => {
                if (isGuest) {
                  setShowLoginPrompt(true);
                } else {
                  const encoded = encodeURIComponent(warrior.name);
                  navigate(`/quiz/${encoded}`);
                }
              }}
            />
          ))}
        </div>
      </div>

      {showLoginPrompt && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h2 className="modal-title">Login Required</h2>
            <p className="modal-text">Please log in to access the quiz feature.</p>
            <div className="modal-buttons">
              <button className="modal-button cancel" onClick={() => setShowLoginPrompt(false)}>Cancel</button>
              <button className="modal-button login" onClick={() => navigate('/login')}>Log In Now</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default WarriorSelect;
