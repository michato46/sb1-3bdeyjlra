import { Link } from 'react-router-dom';

function Footer() {
  const menuItems = [
    { path: '/', label: 'Domů' },
    { path: '/o-nas', label: 'O nás' },
    { path: '/novinky', label: 'Novinky' },
    { path: '/nabidka', label: 'Nabídka' },
    { path: '/vyrobky', label: 'Výrobky' },
    { path: '/kontakt', label: 'Kontakt' }
  ];

  return (
    <footer className="footer">
      <nav className="footer-navigation">
        {menuItems.map(item => (
          <Link key={item.path} to={item.path} className="footer-nav-link">
            {item.label}
          </Link>
        ))}
      </nav>
    </footer>
  );
}

export default Footer;
