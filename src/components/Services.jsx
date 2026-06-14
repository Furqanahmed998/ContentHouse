import React from 'react';
import { Camera, MonitorPlay, Scissors, Palette } from 'lucide-react';
import { useFadeIn } from '../hooks/useFadeIn';
import './Services.css';

const Services = () => {
  const [ref, isVisible] = useFadeIn(0.2);

  const services = [
    {
      icon: <Camera size={32} className="text-accent" />,
      title: 'Cinematic Shoots',
      description: "High-production video shoots that tell your brand's story with drama, depth, and clarity."
    },
    {
      icon: <MonitorPlay size={32} className="text-accent" />,
      title: 'Meta Ads',
      description: 'Performance-driven ad creatives built to stop the scroll and convert cold audiences into customers.'
    },
    {
      icon: <Scissors size={32} className="text-accent" />,
      title: 'Video Editing',
      description: 'Razor-sharp editing that transforms raw footage into polished, engaging content.'
    },
    {
      icon: <Palette size={32} className="text-accent" />,
      title: 'Graphic Designing',
      description: 'Bold visuals and brand assets that make your identity impossible to ignore.'
    }
  ];

  return (
    <section id="services" className="services-section">
      <div className="container" ref={ref}>
        <div className={`fade-in ${isVisible ? 'visible' : ''}`}>
          <span className="section-label">What We Do</span>
          <h2 className="section-title heading-glow">Services</h2>
          <div className="separator"></div>

          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card glass-card">
                <div className="service-icon">
                  {service.icon}
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <div className="service-link">
                  <span className="text-accent">Learn more →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
