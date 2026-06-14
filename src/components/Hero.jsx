import React from 'react';
import { useFadeIn } from '../hooks/useFadeIn';
import './Hero.css';

const Hero = () => {
  const [ref, isVisible] = useFadeIn(0.1);

  return (
    <section id="home" className="hero-section">
      <div className="hero-background"></div>
      
      <div className="container hero-content" ref={ref}>
        <div className={`fade-in ${isVisible ? 'visible' : ''}`}>
          <span className="hero-label">Creative Production Agency</span>
          <h1 className="hero-title heading-glow">
            KAAM<br/>25HAI
          </h1>
          <h2 className="hero-subtitle">Cinematic. Strategic. Unforgettable.</h2>
          <p className="hero-description">
            We help brands grow through powerful visuals, strategic ads, and content that converts.
          </p>
          
          <div className="hero-ctas">
            <a href="#portfolio" className="btn btn-primary">See Our Work</a>
            <a href="#contact" className="btn btn-outline">Get In Touch</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
