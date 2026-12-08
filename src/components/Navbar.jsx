import { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/subjects', label: 'Subjects', dropdown: true },
  { to: '/hackathons', label: 'Hackathons' },
  { to: '/projects', label: 'Projects' },
  { to: '/skill-learn', label: 'Skill Learn' },
  { to: '/careers', label: 'Careers' },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="main-nav" aria-label="Main navigation">
      <button
        type="button"
        className="menu-toggle"
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={18} /> : <Menu size={18} />}
      </button>

      <div className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`}>
        {navItems.map((item) => item.dropdown ? (
          <div className="nav-dropdown" key={item.to}>
            <NavLink
              to="/subjects"
              className={({ isActive }) => `nav-link nav-dropdown-toggle ${isActive ? 'nav-link-active' : ''}`}
              onClick={closeMenu}
            >
              Subjects <ChevronDown size={14} />
            </NavLink>
            <div className="nav-dropdown-menu">
              <NavLink to="/modules" onClick={closeMenu}>Data Science</NavLink>
              <NavLink to="/cloud-computing/modules" onClick={closeMenu}>Cloud Computing</NavLink>
            </div>
          </div>
        ) : (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}
            onClick={closeMenu}
          >
            {item.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;
