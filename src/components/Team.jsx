import React from 'react';
import { useFadeIn } from '../hooks/useFadeIn';
import './Team.css';

const Team = () => {
  const [ref, isVisible] = useFadeIn(0.2);

  const teamMembers = [
    { id: 1, name: 'Cinematographer 1', role: 'Cinematography', image: '/Gemini_Generated_Image_i9s330i9s330i9s3.png' },
    { id: 2, name: 'Cinematographer 2', role: 'Cinematography', image: '/WhatsApp Image 2026-04-04 at 12.34.10.jpeg' },
    { id: 3, name: 'Editor 1', role: 'Video Editor', image: '/Gemini_Generated_Image_bdpw0ibdpw0ibdpw.png' },
    { id: 4, name: 'Editor 2', role: 'Video Editor', image: 'https://placehold.co/400x400/111/444?text=Photo' },
    { id: 5, name: 'Editor 3', role: 'Video Editor', image: 'https://placehold.co/400x400/111/444?text=Photo' },
    { id: 6, name: 'Designer 1', role: 'Graphic Designer', image: 'https://placehold.co/400x400/111/444?text=Photo' },
    { id: 7, name: 'Ads Expert', role: 'Meta Ads Expert', image: 'https://placehold.co/400x400/111/444?text=Photo' },
  ];

  return (
    <section id="team" className="team-section">
      <div className="container" ref={ref}>
        <div className={`fade-in ${isVisible ? 'visible' : ''}`}>
          <span className="section-label">The Squad</span>
          <h2 className="section-title heading-glow">Our Team</h2>
          <div className="separator"></div>

          <div className="team-grid">
            {teamMembers.map((member) => (
              <div key={member.id} className="team-card glass-card">
                <div className="team-image-wrapper">
                  <img src={member.image} alt={member.name} className="team-photo" />
                </div>
                <div className="team-info">
                  <h3 className="team-name">{member.name}</h3>
                  <p className="team-role text-accent">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
