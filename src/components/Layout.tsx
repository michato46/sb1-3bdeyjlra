import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { initScrollAnimations } from '../animations';

function Layout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    window.scrollTo(0, 0);

    setTimeout(() => {
      initScrollAnimations();
    }, 100);
  }, [location]);

  const menuItems = [
    { path: '/', label: 'Úvod' },
    { path: '/o-nas', label: 'O nás' },
    { path: '/novinky', label: 'Novinky' },
    { path: '/nabidka', label: 'Nabídka' },
    { path: '/vyrobky', label: 'Výrobky' },
    { path: '/kontakt', label: 'Kontakt' }
  ];

  return (
    <div className="app">
      <nav className={`nav ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <Link to="/" className="nav-logo">
            <span style={{ fontSize: '1.5rem', marginRight: '0.5rem' }}>🎄</span>
            <img
              src="/images/jatky_tresov_cedule_nahled.jpg"
              alt="Jatky Třesov Logo"
              className="nav-logo-image"
              style={{ border: '2px solid #FFD700' }}
            />
            <span>Jatky Třesov</span>
            <span style={{ fontSize: '1.5rem', marginLeft: '0.5rem' }}>🎅</span>
          </Link>

          <ul className="nav-menu desktop-menu">
            {menuItems.map(item => (
              <li key={item.path}>
                <Link to={item.path}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <button
            className="mobile-menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <ul className="nav-menu mobile-menu">
            {menuItems.map(item => (
              <li key={item.path}>
                <Link to={item.path}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </nav>

      <main>{children}</main>

      <footer className="footer-nav">
        <div className="footer-nav-container">
          <div style={{
            textAlign: 'center',
            fontSize: '2rem',
            marginBottom: '1rem',
            animation: 'sparkle 2s ease-in-out infinite'
          }}>
            🎄 🎅 ⭐ 🎁 🔔
          </div>
          <ul className="footer-menu">
            {menuItems.map(item => (
              <li key={item.path}>
                <Link to={item.path}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div style={{
            textAlign: 'center',
            marginTop: '1rem',
            color: '#165B33',
            fontWeight: 'bold',
            fontSize: '0.9rem'
          }}>
            Přejeme krásné svátky! ❄
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
