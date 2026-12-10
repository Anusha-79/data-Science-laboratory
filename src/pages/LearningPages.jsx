import { BriefcaseBusiness, CodeXml, ExternalLink, Github, Rocket, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteData } from '../data/siteData';

const pageContent = {
  hackathons: {
    key: 'hackathons',
    eyebrow: 'Build under pressure', title: 'Hackathons', icon: Trophy,
    intro: 'Explore challenge themes that combine Data Science and Cloud Computing. Event dates, eligibility, and registration terms are set by each organizer.',
    items: ['Cloud Infrastructure Challenge', 'Data Analytics Sprint', 'Machine Learning Prototype', 'AI for Sustainability'],
  },
  projects: {
    key: 'projects',
    eyebrow: 'Portfolio projects', title: 'Projects', icon: Rocket,
    intro: 'Selected student portfolio work and project concepts retained from the learning portal.',
    items: ['End-to-End Sales Dashboard', 'Cloud-Hosted Analytics API', 'Containerized ML Application', 'Serverless Data Pipeline'],
  },
  skills: {
    key: 'skills',
    eyebrow: 'Targeted learning', title: 'Skill Learn', icon: CodeXml,
    intro: 'Build a consistent skill path from programming fundamentals through cloud and data solutions.',
    items: ['Python and SQL', 'Git and Docker', 'Data Visualization', 'Cloud Architecture', 'Security and IAM', 'CI/CD'],
  },
  careers: {
    key: 'careers',
    eyebrow: 'Career pathways', title: 'Careers', icon: BriefcaseBusiness,
    intro: 'Explore roles that use Data Science, Cloud Computing, and software engineering capabilities.',
    items: ['Data Analyst', 'Data Scientist', 'Cloud Engineer', 'DevOps Engineer', 'ML Engineer', 'Cloud Solutions Architect'],
  },
};

const skillLinks = [
  { title: 'Python and SQL', detail: 'Start with language and query fundamentals.', href: '/resources' },
  { title: 'Git and Docker', detail: 'Learn source control and container basics.', href: 'https://docs.docker.com/get-started/' },
  { title: 'Data Visualization', detail: 'Practice analysis and charting workflows.', href: '/tools' },
  { title: 'Cloud Architecture', detail: 'Follow the cloud computing module sequence.', href: '/cloud-computing/modules' },
  { title: 'Security and IAM', detail: 'Study identity, access, and least privilege.', href: '/cloud-computing/modules/104' },
  { title: 'CI/CD', detail: 'Explore deployment and automation concepts.', href: '/cloud-computing/modules/105' },
];

const careerLinks = [
  { title: 'Internships', detail: 'Browse internship listings and application guidance.', href: 'https://internshala.com/internships/' },
  { title: 'Placement preparation', detail: 'Review campus hiring opportunities and preparation resources.', href: 'https://www.naukri.com/campus' },
  { title: 'Interview practice', detail: 'Practice technical interview questions.', href: 'https://www.hackerrank.com/interview' },
  { title: 'Resume', detail: 'Open the student resume on this site.', href: '/#resume-section' },
];

const portfolioProjects = siteData.resume.projects.map((project) => ({
  ...project,
  technologies: project.name === 'Digital Library'
    ? ['React', 'Vite', 'React Router', 'JavaScript', 'CSS']
    : [],
  github: project.name === 'Digital Library'
    ? 'https://github.com/Anusha-79/data-Science-laboratory'
    : '',
  demo: project.name === 'Digital Library'
    ? 'https://data-science-laboratory.vercel.app/'
    : '',
}));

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
      {page.key === 'hackathons' && (
        <section className="learning-resources-section">
          <div className="learning-section-heading">
            <div>
              <h2>Find an event</h2>
              <p>Browse current listings and confirm each event's eligibility, deadline, and registration details with its organizer.</p>
            </div>
            <a className="secondary-button small-button" href="https://devpost.com/hackathons" target="_blank" rel="noopener noreferrer">
              Browse hackathons <ExternalLink size={15} />
            </a>
          </div>
          <h2>Challenge themes</h2>
        </section>
      )}
      {page.key === 'projects' ? (
        <>
        <div className="cards-grid learning-grid project-portfolio-grid">
          {portfolioProjects.map((project) => (
            <article className="learning-card project-portfolio-card" key={project.name}>
              <span>Portfolio project</span>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="project-technologies">
                <strong>Technologies</strong>
                <p>{project.technologies.length ? project.technologies.join(' · ') : 'Not specified in the portfolio details.'}</p>
              </div>
              <div className="project-card-links">
                {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer"><Github size={15} /> GitHub</a>}
                {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer"><ExternalLink size={15} /> Live demo</a>}
                {!project.github && !project.demo && <span>Project links not provided</span>}
              </div>
            </article>
          ))}
        </div>
        <section className="learning-resources-section">
          <h2>Project concepts</h2>
          <div className="cards-grid learning-grid">
            {page.items.map((item, index) => (
              <article className="learning-card" key={item}>
                <span>Concept {String(index + 1).padStart(2, '0')}</span>
                <h3>{item}</h3>
              </article>
            ))}
          </div>
        </section>
        </>
      ) : (
        <div className="cards-grid learning-grid">
          {page.items.map((item, index) => (
            <article className="learning-card" key={item}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{item}</h3>
            </article>
          ))}
        </div>
      )}

      {page.key === 'skills' && <LinkedResourceList title="Learning paths" items={skillLinks} />}
      {page.key === 'careers' && <LinkedResourceList title="Career resources" items={careerLinks} />}
    </div>
  );
}

function LinkedResourceList({ title, items }) {
  return (
    <section className="learning-resources-section">
      <h2>{title}</h2>
      <div className="learning-resource-grid">
        {items.map((item) => {
          const isExternal = /^https?:\/\//i.test(item.href);
          const content = <>
            <span><strong>{item.title}</strong><ExternalLink size={15} aria-hidden="true" /></span>
            <p>{item.detail}</p>
          </>;

          return isExternal ? (
            <a className="learning-resource-link" key={item.title} href={item.href} target="_blank" rel="noopener noreferrer">{content}</a>
          ) : (
            <Link className="learning-resource-link" key={item.title} to={item.href}>{content}</Link>
          );
        })}
      </div>
    </section>
  );
}
