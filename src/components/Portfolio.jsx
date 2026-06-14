import React, { useState } from 'react';
import { Play, X } from 'lucide-react';
import { useFadeIn } from '../hooks/useFadeIn';
import './Portfolio.css';

const Portfolio = () => {
  const [refReviews, isReviewsVisible] = useFadeIn(0.1);
  const [refWork, isWorkVisible] = useFadeIn(0.1);
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeVideoModal, setActiveVideoModal] = useState(null);
  const [activeImageModal, setActiveImageModal] = useState(null);

  const filters = ['All', 'Cinematic', 'Ads', 'Design', 'Editing'];

  const reviews = [
    { id: 1, client: 'Nike — Brand Film', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { id: 2, client: 'TechFlow — Promo', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { id: 3, client: 'Urban Cafe — Reels', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { id: 4, client: 'StudioX — Meta Ads', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' }
  ];

  const portfolioItems = [
    { id: 1, title: 'Neon Nights', category: 'Cinematic', image: 'https://placehold.co/800x600/111/444?text=Neon+Nights', type: 'video', mediaUrl: 'https://res.cloudinary.com/ddrccysfo/video/upload/q_auto/f_auto/v1779925997/Weekend_Dhamaka_at_Rasrivaz_Friday_Saturday_Sunday_Offers_are_only_for_our_follower_xwkhx2.mp4' },
    { id: 2, title: 'Summer Sale', category: 'Ads', image: 'https://placehold.co/800x600/111/444?text=Summer+Sale', type: 'photo', mediaUrl: 'https://placehold.co/1200x800/111/444?text=Summer+Sale+Full' },
    { id: 3, title: 'Brand Identity', category: 'Design', image: 'https://placehold.co/800x600/111/444?text=Brand+Identity', type: 'photo', mediaUrl: 'https://placehold.co/1200x800/111/444?text=Brand+Identity+Full' },
    { id: 4, title: 'Vlog Cut', category: 'Editing', image: 'https://placehold.co/800x600/111/444?text=Vlog+Cut', type: 'video', mediaUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { id: 5, title: 'Product Launch', category: 'Cinematic', image: 'https://placehold.co/800x600/111/444?text=Product+Launch', type: 'video', mediaUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { id: 6, title: 'Social Banners', category: 'Design', image: 'https://placehold.co/800x600/111/444?text=Social+Banners', type: 'photo', mediaUrl: 'https://placehold.co/1200x800/111/444?text=Social+Banners+Full' },
  ];

  const filteredItems = activeFilter === 'All'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === activeFilter);

  return (
    <>
      {/* Reviews Section */}
      <section id="reviews" className="portfolio-section">
        <div className="container" ref={refReviews}>
          <div className={`fade-in ${isReviewsVisible ? 'visible' : ''}`}>
            <span className="section-label">What Clients Say</span>
            <h2 className="section-title heading-glow">Client Reviews</h2>
            <div className="separator"></div>

            <div className="reviews-grid">
              {reviews.map((review) => (
                <div key={review.id} className="review-card glass-card" onClick={() => setActiveVideoModal(review.videoUrl)}>
                  <div className="review-thumbnail">
                    <div className="play-button">
                      <Play size={32} className="text-accent" fill="currentColor" />
                    </div>
                  </div>
                  <div className="review-info">
                    <p>{review.client}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="portfolio-section bg-alt">
        <div className="container" ref={refWork}>
          <div className={`fade-in ${isWorkVisible ? 'visible' : ''}`}>
            <span className="section-label">Our Work</span>
            <h2 className="section-title heading-glow">Portfolio</h2>
            <div className="separator"></div>

            <div className="portfolio-filters">
              {filters.map(filter => (
                <button
                  key={filter}
                  className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="portfolio-grid">
              {filteredItems.map(item => (
                <div key={item.id} className="portfolio-item glass-card">
                  <div className="portfolio-image-wrapper">
                    <img src={item.image} alt={item.title} className="portfolio-photo" />
                  </div>
                  <div className="portfolio-overlay">
                    <h3 className="portfolio-item-title">{item.title}</h3>
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => item.type === 'video' ? setActiveVideoModal(item.mediaUrl) : setActiveImageModal(item.mediaUrl)}
                    >
                      {item.type === 'video' ? 'Watch Video' : 'View Photo'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Video Modal */}
      {activeVideoModal && (
        <div className="video-modal-overlay" onClick={() => setActiveVideoModal(null)}>
          <div className="video-modal-content" onClick={e => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setActiveVideoModal(null)}>
              <X size={32} />
            </button>
            <div className="video-container">
              <iframe
                src={activeVideoModal}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}

      {/* Image Modal */}
      {activeImageModal && (
        <div className="video-modal-overlay" onClick={() => setActiveImageModal(null)}>
          <div className="image-modal-content" onClick={e => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setActiveImageModal(null)}>
              <X size={32} />
            </button>
            <div className="modal-image-container">
              <img src={activeImageModal} alt="Portfolio Work" className="modal-photo" />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Portfolio;
