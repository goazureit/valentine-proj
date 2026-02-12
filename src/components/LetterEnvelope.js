import React, { useState, useEffect } from 'react';
import './LetterEnvelope.css';

function LetterEnvelope({ letter, onClose }) {
  const [isFlipping, setIsFlipping] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [showHearts, setShowHearts] = useState(false);

  const handleEnvelopeClick = () => {
    if (!isFlipping) {
      setIsFlipping(true);
      setTimeout(() => {
        setIsFlipped(true);
        setIsFlipping(false);
      }, 600);
      setTimeout(() => {
        setIsOpening(true);
        setShowHearts(true);
      }, 800);
      setTimeout(() => setIsOpen(true), 2600);
    }
  };

  return (
    <div className="letter-container">
      {showHearts && (
        <div className="floating-hearts">
          {[...Array(12)].map((_, i) => (
            <span key={i} className="floating-heart" style={{ left: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 2}s` }}>
              {['💕', '💖', '💗', '💓', '💝'][Math.floor(Math.random() * 5)]}
            </span>
          ))}
        </div>
      )}
      <div 
        className={`envelope ${isFlipping ? 'flipping' : ''} ${isFlipped ? 'flipped' : ''} ${isOpening ? 'opening' : ''} ${isOpen ? 'opened' : ''}`}
        onClick={handleEnvelopeClick}
        style={{ cursor: !isFlipping ? 'pointer' : 'default' }}
      >
        {!isFlipping && <div className="click-hint">Click to open 💌</div>}
        <div className="envelope-front">
          <div className="envelope-to">To Chelsie</div>
        </div>
        <div className="envelope-back">
          <div className="envelope-flap"></div>
          <div className="envelope-body"></div>
        </div>
      </div>
      <div className={`letter-paper ${isOpen ? 'visible' : ''}`}>
        <button className="close-btn" onClick={onClose}>✕</button>
        <h2>{letter.title}</h2>
        <div className="letter-date">{letter.date}</div>
        <div className="letter-content" dangerouslySetInnerHTML={{ __html: letter.content }} />
        <div className="letter-signature">{letter.signature}</div>
      </div>
    </div>
  );
}

export default LetterEnvelope;
