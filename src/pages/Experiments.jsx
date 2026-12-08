import { experiments } from '../data/experiments';
import ExperimentCard from '../components/ExperimentCard';

function Experiments({ subject = 'data-science', experimentData = experiments }) {
  const isDataScience = subject === 'data-science';
  const basePath = isDataScience ? '/experiments' : '/cloud-computing/experiments';

  return (
    <div className="page-section">
      <div className="page-heading">
        <p className="eyebrow">{isDataScience ? 'Data Science' : 'Cloud Computing'} · Practical Work</p>
        <h1>Experiments</h1>
      </div>

      <div className="cards-grid experiments-grid">
        {experimentData.map((experiment) => (
          <ExperimentCard key={experiment.id} experiment={experiment} basePath={basePath} />
        ))}
      </div>
    </div>
  );
}

export default Experiments;
