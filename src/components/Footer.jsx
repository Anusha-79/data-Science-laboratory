import { Link } from 'react-router-dom';
import { siteData } from '../data/siteData';

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/subjects', label: 'Subjects' },
  { to: '/hackathons', label: 'Hackathons' },
  { to: '/projects', label: 'Projects' },
  { to: '/skill-learn', label: 'Skill Learn' },
  { to: '/careers', label: 'Careers' },
];

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <div className="footer-brand">{siteData.collegeName}</div>
          <p>{siteData.department}</p>
          <p>Data Science · Cloud Computing</p>
          <p>Digital Library</p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <ul className="footer-links">
            {quickLinks.map((item) => (
              <li key={item.to}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="footer-bottom">© 2026 Digital Library · {siteData.collegeName}</div>
    </footer>
  );
}

export default Footer;
