import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi';
import logo from '../../assets/logo.png';
import { navLinks } from '../../data/navLinks';
import './Navbar.css';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="navbar">
      <div className="navbar__inner container">
        <Link to="/" onClick={closeMenu}>
          <img className="navbar__logo" src={logo} alt="Little Lemon home" width="600" height="164" />
        </Link>

        <button
          type="button"
          className="navbar__toggle"
          aria-expanded={isOpen}
          aria-controls="main-nav"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <HiX aria-hidden="true" /> : <HiMenu aria-hidden="true" />}
        </button>

        <nav
          id="main-nav"
          className={isOpen ? 'navbar__nav navbar__nav--open' : 'navbar__nav'}
          aria-label="Main"
        >
          <ul>
            {navLinks.map(({ label, to }) => (
              <li key={to}>
                <Link
                  to={to}
                  onClick={closeMenu}
                  aria-current={to === pathname + hash ? 'page' : undefined}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
