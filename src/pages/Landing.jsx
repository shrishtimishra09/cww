import { Link, useNavigate } from 'react-router-dom';
import '../pages/vanilla/Landing.css';

const featuredWarriors = [
  {
    name: 'Rani Lakshmibai',
    image: '/images/laxmibai.jpg',
    title: 'Queen of Jhansi, a symbol of bravery.',
  },
  {
    name: 'Maharana Pratap',
    image: '/images/pratap.jpg',
    title: 'The Rajput king who defied the Mughals.',
  },
  {
    name: 'Subhas Chandra Bose',
    image: '/images/bose.jpg',
    title: 'Leader of the Indian National Army.',
  },
];

const Landing = () => {
  const navigate = useNavigate();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="landing-container">
      <header className="top-nav fixed-nav">
        <div className="nav-left">
          <h2 className="brand-title">Chat with Warriors</h2>
        </div>
        <div className="nav-right">
          <button className="btn nav-link-btn" onClick={() => scrollTo('how')}>
            How it Works
          </button>
          <button className="btn nav-link-btn" onClick={() => scrollTo('mission')}>
            Mission
          </button>
          <button onClick={() => navigate('/login')} className="btn login-btn">
            Login
          </button>
          <button onClick={() => navigate('/signup')} className="btn signup-btn">
            Sign Up
          </button>
        

        </div>
      </header>

      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-heading">
            Converse with India’s Great Warriors
          </h1>
          <p className="hero-subtext">
            Step into history and relive the past through interactive conversations with legendary Indian warriors.
          </p>
          <button
            onClick={() => {
              const guestProfile = { name: "Guest" };
              localStorage.setItem("userProfile", JSON.stringify(guestProfile));
              navigate("/select", { state: { guest: true } });
            }}
            className="btn try-btn"
          >
            🚀 Try it Now
          </button>
        </div>
      </section>

      <section className="info-section" id="how">
        <h2 className="section-heading">How It Works</h2>
        <div className="info-cards">
          {[
            ['Chat with History', 'Ask questions directly to the AI version of iconic Indian warriors.'],
            ['Learn Through Dialogue', 'Explore facts, personal stories, and historical events interactively.'],
            ['Preserve the Legacy', 'Engage with Indian heritage and pass it on to future generations.']
          ].map(([title, desc], i) => (
            <div key={i} className="info-card">
              <h3 className="info-title">{title}</h3>
              <p className="info-desc">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="featured-section">
        <h2 className="section-heading">Featured Warriors</h2>
        <div className="warrior-cards">
          {featuredWarriors.map((warrior, index) => (
            <div key={index} className="warrior-card">
              <img src={warrior.image} alt={warrior.name} className="warrior-image" />
              <div className="warrior-info">
                <h3 className="warrior-name">{warrior.name}</h3>
                <p className="warrior-title">{warrior.title}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mission-section" id="mission">
        <h2 className="section-heading">Our Mission</h2>
        <p className="mission-text">
          Our mission is to blend culture, heritage, and technology by giving users the chance to learn about India’s legendary warriors
          through intelligent conversations. By recreating historical voices, we encourage curiosity, patriotism, and pride in Indian history.
        </p>
      </section>
    </div>
  );
};

export default Landing;
