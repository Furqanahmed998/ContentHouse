import React from 'react';
import { useFadeIn } from '../hooks/useFadeIn';
import './About.css';

const About = () => {
  const [ref, isVisible] = useFadeIn(0.2);

  const stats = [
    { label: 'Projects Delivered', value: '50+' },
    { label: 'Happy Clients', value: '30+' },
    { label: 'Years of Impact', value: '3+' }
  ];

  return (
    <section id="about" className="about-section">
      <div className="container" ref={ref}>
        <div className={`fade-in ${isVisible ? 'visible' : ''}`}>
          <span className="section-label">The Director</span>
          <h2 className="section-title heading-glow">Furqan Ahmed</h2>
          <div className="separator"></div>

          <div className="about-content">
            <div className="about-image-container">
              <div className="about-image glass-card">
                <img
                  src="/IMG_20260528_045212.jpg.jpeg"
                  alt="Furqan Ahmed"
                  className="director-photo"
                />
              </div>
            </div>

            <div className="about-text">
              <h3 className="about-role">Director & Creative Lead, Kaam25hai</h3>
              <p className="about-bio">
                "With a passion for cinematic storytelling and data-driven marketing, Furqan leads Kaam25hai's creative vision. From concept to final cut, every project is built to perform — visually and commercially."
              </p>

              <div className="stats-grid">
                {stats.map((stat, index) => (
                  <div key={index} className="stat-card glass-card">
                    <h4 className="stat-value text-accent">{stat.value}</h4>
                    <p className="stat-label">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="team-cards-container">
            <div className="team-card glass-card">
              <div className="team-card-image">
                <img
                  src="https://placehold.co/400x500/111/444?text=Chaos+Creator"
                  alt="Chief Cinematographer"
                />
              </div>
              <div className="team-card-text">
                <h3 className="team-role">Chaos Creator</h3>
                <p className="team-title">aka Chief Cinematographer</p>
              </div>
            </div>

            <div className="team-card glass-card">
              <div className="team-card-image">
                <img
                  src="/WhatsApp Image 2026-05-28 at 5.18.28 AM.jpeg"
                  alt="Chief Editor"
                />
              </div>
              <div className="team-card-text">
                <h3 className="team-role">Story Architect</h3>
                <p className="team-title">aka Chief Editor</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
