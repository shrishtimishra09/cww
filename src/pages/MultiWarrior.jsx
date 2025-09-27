import "./vanilla/MultiWarrior.css";
import { useState } from "react";
import axios from "axios";

const MultiWarrior = () => {
  const [warrior1, setWarrior1] = useState("");
  const [warrior2, setWarrior2] = useState("");
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);

  const warriors = [
    "Rani Lakshmibai",
    "Chhatrapati Shivaji",
    "Maharana Pratap",
    "Subhas Chandra Bose",
    "Bhagat Singh",
    "Tatya Tope",
    "Tipu Sultan",
    "Emperor Ashoka",
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!warrior1 || !warrior2 || !message) {
      alert("⚠️ Select both warriors and type a message!");
      return;
    }
    if (warrior1 === warrior2) {
      alert("⚠️ Choose two different warriors.");
      return;
    }

    setLoading(true);
    setReply("");
    try {
      const res = await axios.post("http://localhost:5000/multi_chat", {
        warrior1,
        warrior2,
        message,
      });
      setReply(res.data.reply);
    } catch (err) {
      console.error(err);
      setReply("❌ Error communicating with the server.");
    } finally {
      setLoading(false);
    }
  };
  const renderDebate = () => {
    if (!reply) return null;
    const sections = reply.split(/⚔️/).filter(Boolean);
    return sections.map((sec, i) => {
      const [title, ...content] = sec.split(":\n");
      return (
        <div key={i} className="debate-column">
          <h4>{title.trim()}</h4>
          <p>{content.join("\n").trim()}</p>
        </div>
      );
    });
  };

  return (
    <div className="multiwarrior-container">
      <h2 className="multiwarrior-title">🗡️ Multi-Warrior Debate</h2>
      <form onSubmit={handleSubmit} className="multiwarrior-form">
        <div className="select-warriors">
          <select value={warrior1} onChange={(e) => setWarrior1(e.target.value)}>
            <option value="">Select Warrior 1</option>
            {warriors.map((w) => (
              <option key={w} value={w}>
                {w}
              </option>
            ))}
          </select>

          <select value={warrior2} onChange={(e) => setWarrior2(e.target.value)}>
            <option value="">Select Warrior 2</option>
            {warriors.map((w) => (
              <option key={w} value={w}>
                {w}
              </option>
            ))}
          </select>
        </div>

        <textarea
          placeholder="Type your message to start the debate..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={5}
        />

        <button type="submit" disabled={loading} className="multiwarrior-btn">
          {loading ? "⚔️ Debating..." : "Start Debate"}
        </button>
      </form>

      {reply && <div className="debate-container">{renderDebate()}</div>}
    </div>
  );
};

export default MultiWarrior;
