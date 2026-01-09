import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import './NavigationSection.css';

const logoSrc = '/kodekorealogo.png';

function Logo() {
  const [imageError, setImageError] = useState(false);
  const navigate = useNavigate();

  if (imageError) {
    return (
      <span
        className="text-white font-bold text-xl cursor-pointer"
        onClick={() => navigate('/')}
      >
        KODE KOREA
      </span>
    );
  }

  return (
    <img
      src={logoSrc}
      alt="KODE KOREA 로고"
      className="navigation-logo-image cursor-pointer"
      onError={() => setImageError(true)}
      onClick={() => navigate('/')}
    />
  );
}

export function NavigationSection() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const menuItems = [
    { label: '소개', id: 'about' },
    { label: '커리큘럼', id: 'curriculum' },
    { label: '프로그램 모집', id: 'recruit', isPage: true },
    { label: '차별점', id: 'difference' },
    { label: '교육방식', id: 'methodology' },
    { label: '후기', id: 'reviews' },
    { label: '문의', id: 'contact' }
  ];

  const handleNavClick = (item: { label: string, id: string, isPage?: boolean }) => {
    setIsOpen(false);

    if (item.isPage) {
      navigate('/' + item.id);
      return;
    }

    if (location.pathname !== '/') {
      navigate('/');
      // Give time for navigation to complete
      setTimeout(() => {
        const element = document.getElementById(item.id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } else {
      const element = document.getElementById(item.id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <nav className="navigation-section">
      {/* Desktop Navigation */}
      <div className="navigation-desktop">
        <div className="navigation-logo-container">
          <Logo />
        </div>
        <div className="flex items-center gap-8">
          <ul className="navigation-menu">
            {menuItems.map((item, index) => (
              <li key={index}>
                <button
                  onClick={() => handleNavClick(item)}
                  className="navigation-link bg-transparent border-none cursor-pointer"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="navigation-mobile">
        <div className="navigation-mobile-header">
          <div className="navigation-logo-container">
            <Logo />
          </div>
          <button
            className="navigation-toggle"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <Menu className="navigation-icon" />
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <div className={`navigation-overlay ${isOpen ? 'navigation-overlay-open' : ''}`} onClick={toggleMenu} />

        {/* Mobile Menu Sidebar */}
        <div className={`navigation-sidebar ${isOpen ? 'navigation-sidebar-open' : ''}`}>
          <div className="navigation-sidebar-header">
            <button
              className="navigation-close"
              onClick={toggleMenu}
              aria-label="Close menu"
            >
              <X className="navigation-icon-close" />
            </button>
          </div>
          <ul className="navigation-menu-mobile">
            {menuItems.map((item, index) => (
              <li key={index}>
                <button
                  onClick={() => handleNavClick(item)}
                  className="navigation-link-mobile w-full text-left bg-transparent border-none cursor-pointer"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );

}
