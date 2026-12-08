import { Cloud, Database } from 'lucide-react';
import { Link } from 'react-router-dom';

function Subjects() {
  return (
    <div className="page-section">
      <div className="page-heading">
        <p className="eyebrow">Learning Subjects</p>
        <h1>Subjects</h1>
        <p className="resources-intro">Choose a subject to view its own modules, experiments, tools, and learning resources.</p>
      </div>

      <div className="cards-grid two-up subject-grid">
        <article className="subject-card">
          <div className="subject-card-icon"><Database size={28} /></div>
          <p className="eyebrow">Subject 01</p>
          <h2>Data Science</h2>
          <p>Explore Python, data analysis, visualization, machine learning, and practical data science experiments.</p>
          <div className="subject-card-actions">
            <Link to="/modules" className="primary-button">View Modules</Link>
            <Link to="/experiments" className="secondary-button">View Experiments</Link>
          </div>
        </article>

        <article className="subject-card">
          <div className="subject-card-icon"><Cloud size={28} /></div>
          <p className="eyebrow">Subject 02</p>
          <h2>Cloud Computing</h2>
          <p>Learn cloud foundations, virtualization, networking, storage, security, serverless, and deployment.</p>
          <div className="subject-card-actions">
            <Link to="/cloud-computing/modules" className="primary-button">View Modules</Link>
            <Link to="/cloud-computing/experiments" className="secondary-button">View Experiments</Link>
          </div>
        </article>
      </div>
    </div>
  );
}

export default Subjects;
