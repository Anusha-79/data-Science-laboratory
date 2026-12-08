import { BriefcaseBusiness, CodeXml, Rocket, Trophy } from 'lucide-react';

const pageContent = {
  hackathons: {
    eyebrow: 'Build under pressure', title: 'Hackathons', icon: Trophy,
    intro: 'Find practice challenges and team projects that combine Data Science and Cloud Computing skills.',
    items: ['Cloud Infrastructure Challenge', 'Data Analytics Sprint', 'Machine Learning Prototype', 'AI for Sustainability'],
  },
  projects: {
    eyebrow: 'Portfolio projects', title: 'Projects', icon: Rocket,
    intro: 'Create practical projects that demonstrate both subject knowledge and end-to-end implementation.',
    items: ['End-to-End Sales Dashboard', 'Cloud-Hosted Analytics API', 'Containerized ML Application', 'Serverless Data Pipeline'],
  },
  skills: {
    eyebrow: 'Targeted learning', title: 'Skill Learn', icon: CodeXml,
    intro: 'Build a consistent skill path from programming fundamentals through cloud and data solutions.',
    items: ['Python and SQL', 'Git and Docker', 'Data Visualization', 'Cloud Architecture', 'Security and IAM', 'CI/CD'],
  },
  careers: {
    eyebrow: 'Career pathways', title: 'Careers', icon: BriefcaseBusiness,
    intro: 'Explore roles that use Data Science, Cloud Computing, and software engineering capabilities.',
    items: ['Data Analyst', 'Data Scientist', 'Cloud Engineer', 'DevOps Engineer', 'ML Engineer', 'Cloud Solutions Architect'],
  },
};

export function Hackathons() { return <LearningPage page={pageContent.hackathons} />; }
export function Projects() { return <LearningPage page={pageContent.projects} />; }
export function SkillLearn() { return <LearningPage page={pageContent.skills} />; }
export function Careers() { return <LearningPage page={pageContent.careers} />; }

function LearningPage({ page }) {
  const Icon = page.icon;
  return (
    <div className="page-section">
      <div className="page-heading">
        <p className="eyebrow">{page.eyebrow}</p>
        <h1>{page.title}</h1>
        <p className="resources-intro">{page.intro}</p>
      </div>
      <div className="learning-feature">
        <div className="learning-feature-icon"><Icon size={30} /></div>
        <div>
          <p className="eyebrow">Recommended opportunities</p>
          <h2>Build, test, and advance</h2>
        </div>
      </div>
      <div className="cards-grid learning-grid">
        {page.items.map((item, index) => (
          <article className="learning-card" key={item}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <h3>{item}</h3>
          </article>
        ))}
      </div>
    </div>
  );
}
