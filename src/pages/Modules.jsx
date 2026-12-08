import { modules } from '../data/modules';
import ModuleCard from '../components/ModuleCard';

function Modules({ subject = 'data-science', moduleData = modules }) {
  const isDataScience = subject === 'data-science';
  const basePath = isDataScience ? '/modules' : '/cloud-computing/modules';

  return (
    <div className="page-section">
      <div className="page-heading">
        <p className="eyebrow">{isDataScience ? 'Data Science' : 'Cloud Computing'} · Academic Structure</p>
        <h1>Modules</h1>
      </div>

      <div className="cards-grid modules-grid">
        {moduleData.map((module) => (
          <ModuleCard key={module.id} module={module} basePath={basePath} />
        ))}
      </div>
    </div>
  );
}

export default Modules;
