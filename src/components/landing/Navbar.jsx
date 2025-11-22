import React, { useState, useEffect } from 'react';
import { FaShoppingBag, FaBars, FaSearch, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
        <div className="navbar-pill">
          <div className="navbar-content">
            {/* Left: Navigation Links (Desktop) */}
            <div className="nav-left hidden-mobile">
              <a href="#shop" className="nav-link">TIENDA</a>
              <a href="#story" className="nav-link">NOSOTROS</a>
              <a href="#contact" className="nav-link">PREGUNTAS</a>
            </div>

            {/* Center: Logo */}
            <div className="logo">
              HUESO<span className="text-primary">LOKO</span>
            </div>

            {/* Right: Actions */}
            <div className="nav-actions">
              <button className="icon-btn" aria-label="Buscar">
                <FaSearch size={20} />
              </button>
              <div className="cart-container">
                <button className="icon-btn cart-btn" aria-label="Carrito de compras">
                  <FaShoppingBag size={20} />
                </button>
                <span className="cart-badge" aria-label="1 articulo en carrito">1</span>
              </div>
              <button
                className="mobile-menu-btn hidden-desktop"
                onClick={toggleMobileMenu}
                aria-label={isMobileMenuOpen ? 'Cerrar menu' : 'Abrir menu'}
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Accent Line (visible on scroll) */}
        <div className={`accent-line ${isScrolled ? 'visible' : ''}`} />
      </nav>

      {/* Mobile Menu Drawer */}
      <div className={`mobile-menu-overlay ${isMobileMenuOpen ? 'open' : ''}`} onClick={closeMobileMenu}>
        <div
          className={`mobile-menu-drawer ${isMobileMenuOpen ? 'open' : ''}`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="mobile-menu-header">
            <span className="mobile-menu-title">Menu</span>
            <button
              className="mobile-close-btn"
              onClick={closeMobileMenu}
              aria-label="Cerrar menu"
            >
              <FaTimes size={24} />
            </button>
          </div>
          <nav className="mobile-nav-links">
            <a href="#shop" className="mobile-nav-link" onClick={closeMobileMenu}>TIENDA</a>
            <a href="#story" className="mobile-nav-link" onClick={closeMobileMenu}>NOSOTROS</a>
            <a href="#contact" className="mobile-nav-link" onClick={closeMobileMenu}>PREGUNTAS</a>
          </nav>
        </div>
      </div>

      <style jsx>{`
        .navbar {
          position: sticky;
          top: 0;
          z-index: 100;
          padding: 1rem;
          transition: all 0.3s ease;
        }

        .navbar-pill {
          background-color: var(--color-cream);
          border-radius: var(--radius-pill);
          border: 1px solid rgba(0, 0, 0, 0.08);
          padding: 0.75rem 1.5rem;
          max-width: 1200px;
          margin: 0 auto;
          transition: all 0.3s ease;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
        }

        .navbar-scrolled .navbar-pill {
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        }

        .navbar-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: relative;
        }

        .nav-left {
          display: flex;
          gap: 2rem;
        }

        .nav-link {
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 0.9rem;
          letter-spacing: 0.05em;
          color: var(--color-text);
          transition: color 0.2s;
          padding: 0.5rem 0;
        }

        .nav-link:hover {
          color: var(--color-primary);
        }

        .logo {
          font-family: var(--font-heading);
          font-size: 1.75rem;
          font-weight: 800;
          color: var(--color-text);
          letter-spacing: -0.02em;
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
        }

        .logo .text-primary {
          color: var(--color-primary);
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .icon-btn {
          background: none;
          color: var(--color-text);
          padding: 10px;
          border-radius: 50%;
          transition: all 0.2s;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          min-width: 44px;
          min-height: 44px;
        }

        .icon-btn:hover {
          background-color: rgba(0, 0, 0, 0.05);
        }

        .icon-btn:focus {
          outline: 2px solid var(--color-primary);
          outline-offset: 2px;
        }

        .cart-container {
          position: relative;
        }

        .cart-btn {
          color: var(--color-primary);
        }

        .cart-badge {
          position: absolute;
          top: 2px;
          right: 2px;
          background-color: var(--color-text);
          color: white;
          font-size: 0.7rem;
          font-weight: bold;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid var(--color-cream);
        }

        .mobile-menu-btn {
          background: none;
          padding: 10px;
          color: var(--color-text);
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          min-width: 44px;
          min-height: 44px;
        }

        .mobile-menu-btn:focus {
          outline: 2px solid var(--color-primary);
          outline-offset: 2px;
        }

        .accent-line {
          height: 2px;
          background-color: var(--color-primary);
          max-width: 1200px;
          margin: 0.5rem auto 0;
          border-radius: 2px;
          opacity: 0;
          transform: scaleX(0.9);
          transition: all 0.3s ease;
        }

        .accent-line.visible {
          opacity: 1;
          transform: scaleX(1);
        }

        /* Mobile Menu Overlay */
        .mobile-menu-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(0, 0, 0, 0.5);
          z-index: 200;
          opacity: 0;
          visibility: hidden;
          transition: all 0.3s ease;
        }

        .mobile-menu-overlay.open {
          opacity: 1;
          visibility: visible;
        }

        /* Mobile Menu Drawer */
        .mobile-menu-drawer {
          position: fixed;
          top: 0;
          right: 0;
          width: 280px;
          max-width: 85vw;
          height: 100vh;
          background-color: var(--color-cream);
          z-index: 201;
          transform: translateX(100%);
          transition: transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          display: flex;
          flex-direction: column;
        }

        .mobile-menu-drawer.open {
          transform: translateX(0);
        }

        .mobile-menu-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem;
          border-bottom: 1px solid rgba(0, 0, 0, 0.08);
        }

        .mobile-menu-title {
          font-family: var(--font-heading);
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--color-text);
        }

        .mobile-close-btn {
          background: none;
          border: none;
          color: var(--color-text);
          padding: 10px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          min-width: 44px;
          min-height: 44px;
          border-radius: 50%;
          transition: background 0.2s;
        }

        .mobile-close-btn:hover {
          background-color: rgba(0, 0, 0, 0.05);
        }

        .mobile-close-btn:focus {
          outline: 2px solid var(--color-primary);
          outline-offset: 2px;
        }

        .mobile-nav-links {
          display: flex;
          flex-direction: column;
          padding: 1rem 0;
        }

        .mobile-nav-link {
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 1.1rem;
          letter-spacing: 0.05em;
          color: var(--color-text);
          padding: 1rem 1.5rem;
          transition: all 0.2s;
          border-left: 3px solid transparent;
        }

        .mobile-nav-link:hover {
          color: var(--color-primary);
          background-color: rgba(255, 107, 53, 0.05);
          border-left-color: var(--color-primary);
        }

        /* Visibility utilities */
        .hidden-mobile {
          display: none;
        }

        .hidden-desktop {
          display: flex;
        }

        @media (min-width: 768px) {
          .hidden-mobile {
            display: flex;
          }

          .hidden-desktop {
            display: none;
          }

          .navbar-pill {
            padding: 1rem 2rem;
          }

          .logo {
            font-size: 2rem;
          }

          .nav-actions {
            gap: 1rem;
          }
        }

        @media (max-width: 767px) {
          .navbar {
            padding: 0.75rem;
          }

          .navbar-pill {
            padding: 0.5rem 1rem;
          }

          .logo {
            position: static;
            transform: none;
            font-size: 1.5rem;
          }

          .navbar-content {
            justify-content: space-between;
          }

          .nav-actions {
            gap: 0.25rem;
          }

          .icon-btn {
            padding: 8px;
            min-width: 40px;
            min-height: 40px;
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;
