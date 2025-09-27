import { useEffect, useState, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { auth, db } from './firebase';
import { doc, setDoc, getDoc, deleteDoc } from 'firebase/firestore';
import '../pages/vanilla/Chat.css';
import { checkAndAwardBadges } from "../utils/checkAndAwardBadges";


const warriorImages = {
  'Rani Lakshmibai': '/images/laxmibai.jpg',
  'Chhatrapati Shivaji': '/images/shivaji.jpg',
  'Maharana Pratap': '/images/pratap.jpg',
  'Tipu Sultan': '/images/tipu.jpg',
  'Tatya Tope': '/images/tatya.jpg',
  'Subhas Chandra Bose': '/images/bose.jpg',
  'Ashoka': '/images/ashoka.jpg',
  'Bhagat Singh': '/images/bhagat.jpg',
};

const warriorSummaries = {
  'Rani Lakshmibai': 'The Queen of Jhansi, known for her bravery and leadership in the 1857 rebellion.',
  'Chhatrapati Shivaji': 'Founder of the Maratha Empire, known for guerrilla warfare and valor.',
  'Maharana Pratap': 'Legendary Rajput warrior king, remembered for the Battle of Haldighati and resistance to the Mughals.',
  'Tipu Sultan': 'The Tiger of Mysore, known for advanced military tactics and resistance to British rule.',
  'Tatya Tope': 'A close ally of Rani Lakshmibai and a strategic leader in the 1857 revolt.',
  'Subhas Chandra Bose': 'Leader of the INA who believed in armed struggle against British rule.',
  'Ashoka': 'Emperor of the Maurya Dynasty, known for spreading Buddhism after the Kalinga war.',
  'Bhagat Singh': 'Young revolutionary who became a national icon of resistance through martyrdom.',
};

const Chat = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const warriorName = decodeURIComponent(location.pathname.split('/').pop());
  const isGuest = location.state?.guest === true;

  const [messages, setMessages] = useState([]);
  const [userInput, setUserInput] = useState('');
  const [userId, setUserId] = useState(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [usedVoice, setUsedVoice] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (isGuest) {
      setUserId(null);
      return;
    }

    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (user) {
        setUserId(user.uid);
        const chatRef = doc(db, 'users', user.uid, 'chats', warriorName);
        const docSnap = await getDoc(chatRef);
        if (docSnap.exists()) {
          setMessages(docSnap.data().messages || []);
        }
      } else {
        navigate('/login');
      }
    });

    return () => {
      stopSpeaking(); 
      unsubscribe();
    };
  }, [warriorName, navigate, isGuest]);

  const speakResponse = (text) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-IN';
      utterance.rate = 1;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      speechSynthesis.speak(utterance);
    }
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window && speechSynthesis.speaking) {
      speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  const handleSend = async () => {
    if (!userInput.trim()) return;

    const newMessage = { sender: 'You', text: userInput, timestamp: Date.now() };
    const updatedMessages = [...messages, newMessage];
    setMessages(updatedMessages);

    try {
      const res = await fetch('http://localhost:5000/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userInput, warrior: warriorName }),
      });

      const data = await res.json();
      const botReply = {
        sender: warriorName,
        text: data.reply,
        timestamp: Date.now(),
      };

      const finalMessages = [...updatedMessages, botReply];
      setMessages(finalMessages);

      if (usedVoice) speakResponse(data.reply); 

      if (userId) {
        const chatRef = doc(db, 'users', userId, 'chats', warriorName);
        await setDoc(chatRef, { messages: finalMessages });
      }
    } catch (err) {
      console.error('Error talking to warrior:', err);
    }

    setUserInput('');
    setUsedVoice(false); 
  };

  const handleVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return alert('Speech recognition not supported.');

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      const spokenText = event.results[0][0].transcript;
      setUserInput(spokenText);
      setUsedVoice(true); 
    };

    recognition.onerror = (err) => {
      console.error('Speech recognition error:', err);
    };

    recognition.start();
  };

  const clearHistory = async () => {
    stopSpeaking(); 
    if (!userId) {
      setMessages([]);
      return;
    }
    try {
      await deleteDoc(doc(db, 'users', userId, 'chats', warriorName));
      setMessages([]);
      alert('Chat history cleared for ' + warriorName);
    } catch (error) {
      console.error('Error clearing history:', error);
      await checkAndAwardBadges(updatedUserData);

    }
  };

  const goBack = () => {
    stopSpeaking(); 
    navigate('/select', { state: { guest: isGuest } });
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <img
          src={warriorImages[warriorName]}
          alt={warriorName}
          className="warrior-img"
        />
        <div className="warrior-details">
          <h2>{warriorName}</h2>
          <p>{warriorSummaries[warriorName]}</p>
        </div>
      </div>

      <div className="chat-window">
        <div className="chat-messages">
          {messages.map((msg, i) => (
            <div key={i} className={`message ${msg.sender === 'You' ? 'you' : 'warrior'}`}>
              <div className="bubble">
                <strong>{msg.sender}:</strong> {msg.text}
              </div>
              <div className="timestamp">
                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        <div className="chat-input">
          <input
            type="text"
            placeholder="Ask something about history..."
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
          />
          <button onClick={handleSend}>Send</button>
          <button onClick={handleVoiceInput}>🎙️</button>
        </div>

        {isSpeaking && (
          <div style={{ textAlign: 'center', marginTop: '10px' }}>
            <button className="action-btn stop-speak-btn" onClick={stopSpeaking}>
              🛑 Stop Speaking
            </button>
          </div>
        )}

        <div className="chat-actions">
          <button onClick={goBack} className="action-btn">← Choose another warrior</button>
          <button onClick={clearHistory} className="action-btn">🗑️ Clear Chat</button>
        </div>
      </div>
    </div>
  );
};

export default Chat;
