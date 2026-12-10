import { useState } from 'react';
import {
  BookOpen,
  BriefcaseBusiness,
  Cloud,
  Code2,
  FolderKanban,
  FolderOpen,
  GraduationCap,
  Home,
  Library,
  Menu,
  Trophy,
  X,
} from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/subjects', label: 'Subjects', icon: GraduationCap },
  { to: '/hackathons', label: 'Hackathons', icon: Trophy },
  { to: '/projects', label: 'Projects', icon: FolderKanban },
  { to: '/skill-learn', label: 'Skill Learn', icon: BookOpen },
  { to: '/careers', label: 'Careers', icon: BriefcaseBusiness },
];

const libraryItems = [
  { to: '/modules', label: 'Data Science Modules', icon: Library },
  { to: '/cloud-computing/modules', label: 'Cloud Computing', icon: Cloud },
  { to: '/experiments', label: 'Experiments', icon: Code2 },
  { to: '/tools', label: 'Tools', icon: Code2 },
  { to: '/resources', label: 'Resources', icon: FolderOpen },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isSubjectRoute = ['/subjects', '/modules', '/experiments', '/cloud-computing'].some((path) => pathname.startsWith(path));

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <button
        type="button"
        className="menu-toggle"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-controls="primary-sidebar"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={18} /> : <Menu size={18} />}
      </button>

      {menuOpen && <button className="sidebar-backdrop" type="button" aria-label="Close navigation menu" onClick={closeMenu} />}

      <aside id="primary-sidebar" className={`academic-sidebar${menuOpen ? ' academic-sidebar-open' : ''}`}>
        <nav className="sidebar-nav" aria-label="Main navigation">
          <p className="sidebar-section-label">Portal</p>
          {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => `sidebar-link${isActive || (to === '/subjects' && isSubjectRoute) ? ' sidebar-link-active' : ''}`}
            onClick={closeMenu}
          >
            <Icon size={18} aria-hidden="true" />
            <span>{label}</span>
          </NavLink>
          ))}

          <p className="sidebar-section-label sidebar-section-spaced">Academic Library</p>
          {libraryItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `sidebar-link sidebar-link-secondary${isActive ? ' sidebar-link-active' : ''}`}
              onClick={closeMenu}
            >
              <Icon size={17} aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}

export default Navbar;
