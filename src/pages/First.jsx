import React, { useEffect } from 'react';
import '../pages/vanilla/First.css';
import { useNavigate } from 'react-router-dom';

const First = () => {
  const navigate = useNavigate();

  const handleStart = () => {
    navigate('/landing');
  };
  useEffect(() => {
    const numParticles = 30;
    const wrapper = document.querySelector('.first-wrapper');

    for (let i = 0; i < numParticles; i++) {
      const particle = document.createElement('div');
      particle.classList.add('particle');
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      particle.style.width = `${5 + Math.random() * 10}px`;
      particle.style.height = particle.style.width;
      particle.style.animationDuration = `${5 + Math.random() * 10}s`;
      wrapper.appendChild(particle);
    }

    return () => {
      const particles = document.querySelectorAll('.particle');
      particles.forEach(p => p.remove());
    };
  }, []);

  return (
    <div className="first-wrapper">
      <div className="first-overlay">
        <div className="first-content-box">
          <h1 className="first-heading">
            Welcome to <span className="highlight">Warriors of India</span>
          </h1>
          <p className="first-tagline">
            Step into the past and chat with legendary warriors from Indian history.
          </p>
          <p className="first-description">
            Experience interactive storytelling and live conversations with heroes like Rani Lakshmibai,
            Shivaji Maharaj, and Tipu Sultan. Learn about their strategies, victories, and philosophies
            in a dynamic and immersive way.
          </p>
          <button className="first-btn" onClick={handleStart}>
            🚀 Take this Experience
          </button>
        </div>
      </div>
    </div>
  );
};

export default First;
