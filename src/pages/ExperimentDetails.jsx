import { ArrowLeft } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import CodeEditor from '../components/CodeEditor';
import YouTubeEmbed from '../components/YouTubeEmbed';
import { experiments } from '../data/experiments';

function getRequirements(code = '') {
  const packageNames = {
    numpy: 'NumPy',
    pandas: 'Pandas',
    matplotlib: 'Matplotlib',
    sklearn: 'scikit-learn',
  };
  const importedPackages = [...code.matchAll(/^\s*(?:from|import)\s+([\w.]+)/gm)]
    .map(([, moduleName]) => packageNames[moduleName.split('.')[0]])
    .filter(Boolean);

  return ['Python 3', ...new Set(importedPackages)];
}

function ExperimentDetails({ subject = 'data-science', experimentData = experiments }) {
  const { id } = useParams();
  const experiment = experimentData.find((entry) => String(entry.id) === String(id));
  const isDataScience = subject === 'data-science';
  const backPath = isDataScience ? '/experiments' : '/cloud-computing/experiments';

  if (!experiment) {
    return (
      <div className="page-section not-found-box">
        <h1>404 - Page Not Found</h1>
        <p>The requested experiment could not be found.</p>
        <Link to={backPath} className="primary-button">Back to Experiments</Link>
      </div>
    );
  }

  const requirements = getRequirements(experiment.code);

  return (
    <div className="page-section detail-layout">
      <div className="page-heading page-heading-inline">
        <div>
          <p className="eyebrow">Experiment {experiment.number}</p>
          <h1>{experiment.title}</h1>
        </div>
        <Link to={backPath} className="secondary-button small-button">
          <ArrowLeft size={15} /> Back to Experiments
        </Link>
      </div>

      <div className="detail-card">
        <div className="detail-grid two-col">
          <div className="detail-panel">
            <h2>Aim</h2>
            <p>{experiment.aim}</p>
          </div>
          <div className="detail-panel">
            <h2>Requirements</h2>
            <ul>{requirements.map((requirement) => <li key={requirement}>{requirement}</li>)}</ul>
          </div>
        </div>
        <div className="detail-panel">
          <h2>Objective</h2>
          <p>{experiment.objective}</p>
        </div>
        <div className="detail-panel">
          <h2>Theory</h2>
          <p>{experiment.theory}</p>
        </div>
        <div className="detail-panel">
          <h2>Algorithm / Procedure</h2>
          <ol>{experiment.procedure.map((step) => <li key={step}>{step}</li>)}</ol>
        </div>
        <div className="detail-grid two-col experiment-report-grid">
          <div className="detail-panel">
            <h2>Expected Output</h2>
            {experiment.expectedOutput ? <pre>{experiment.expectedOutput}</pre> : <p>Run the provided example below to generate its output. The result appears in the live result panel.</p>}
          </div>
          <div className="detail-panel">
            <h2>Result</h2>
            <p>Execute the source code below to produce and review the experiment result.</p>
          </div>
        </div>
        <div className="detail-panel video-panel">
          <h2>Experiment Overview</h2>
          <YouTubeEmbed url={experiment.youtubeUrl} title={experiment.title} />
        </div>
        <CodeEditor
          initialCode={experiment.code}
          experimentNumber={experiment.number}
          title={experiment.title}
          colabUrl={experiment.colabUrl}
        />
      </div>
    </div>
  );
}

export default ExperimentDetails;
