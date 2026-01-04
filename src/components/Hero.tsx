import { useEffect, useRef } from 'react';

function Hero() {
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!imageRef.current) return;
      const scrolled = window.scrollY;
      const parallaxSpeed = 0.5;
      imageRef.current.style.transform = `translateY(${scrolled * parallaxSpeed}px) scale(${1 + scrolled * 0.0001})`;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="hero" className="hero" style={{ position: 'relative' }}>
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '20px',
        fontSize: '3rem',
        zIndex: 100,
        animation: 'float 3s ease-in-out infinite'
      }}>🎄</div>
      <div style={{
        position: 'absolute',
        top: '20px',
        right: '20px',
        fontSize: '3rem',
        zIndex: 100,
        animation: 'float 3s ease-in-out infinite',
        animationDelay: '1s'
      }}>🎅</div>
      <img
        ref={imageRef}
        src="/images/jatky_tresov_cedule_nahled.jpg"
        alt="Jatky Třesov"
        className="hero-logo-image"
        style={{
          border: '4px solid #FFD700',
          boxShadow: '0 8px 24px rgba(212, 175, 55, 0.4), 0 0 40px rgba(255, 215, 0, 0.2)'
        }}
      />
      <div className="hero-overlay-transparent">
        <div style={{
          textAlign: 'center',
          fontSize: '2rem',
          marginBottom: '2rem',
          color: '#C41E3A',
          fontWeight: 'bold',
          textShadow: '2px 2px 4px rgba(255, 215, 0, 0.8)',
          animation: 'sparkle 2s ease-in-out infinite'
        }}>
          🎄 Veselé Vánoce! 🎅
        </div>
        <div className="opening-hours-hero" style={{ paddingTop: '1.5rem' }}>
          <img
            src="/images/oteviraci_doba.png"
            alt="Otevírací doba"
            style={{
              maxWidth: '400px',
              width: '100%',
              height: 'auto',
              margin: '0 auto',
              display: 'block',
              borderRadius: '12px',
              boxShadow: '0 8px 16px rgba(212, 175, 55, 0.6), 0 0 30px rgba(255, 215, 0, 0.3)',
              border: '3px solid #FFD700'
            }}
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
