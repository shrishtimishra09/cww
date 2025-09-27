import { useEffect, useState } from "react";
import { auth, db } from "./firebase";
import { collection, getDocs } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import "../pages/vanilla/History.css"; 

const History = () => {
  const [chatSummaries, setChatSummaries] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchChatHistory = async () => {
      const user = auth.currentUser;
      if (!user) {
        navigate("/login");
        return;
      }

      const chatCollection = collection(db, "users", user.uid, "chats");
      const chatDocs = await getDocs(chatCollection);

      const summaries = chatDocs.docs.map((doc) => {
        const messages = doc.data().messages || [];
        const lastMsg = messages[messages.length - 1];
        return {
          warrior: doc.id,
          lastMessage: lastMsg?.text || "No messages yet",
          timestamp: lastMsg?.timestamp || 0,
        };
      });

      setChatSummaries(
        summaries.sort((a, b) => b.timestamp - a.timestamp)
      );
    };

    fetchChatHistory();
  }, [navigate]);

  const formatTime = (ts) =>
    ts ? new Date(ts).toLocaleString() : "No time available";

  return (
    <div className="history-container">
      <button
        onClick={() => navigate("/select")}
        className="back-button-history"
      >
        ← Back
      </button>

      <h1 className="history-title">🕰️ Chat History</h1>

      {chatSummaries.length === 0 ? (
        <p className="no-history">No chat history found.</p>
      ) : (
        <div className="history-list">
          {chatSummaries.map((chat) => (
            <div
              key={chat.warrior}
              className="history-card"
              onClick={() =>
                navigate(`/chat/${encodeURIComponent(chat.warrior)}`)
              }
            >
              <h2 className="history-warrior-name">{chat.warrior}</h2>
              <p className="history-last-message">{chat.lastMessage}</p>
              <p className="history-timestamp">{formatTime(chat.timestamp)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;
