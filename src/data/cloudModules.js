const makePage = (title, objective, overview, bullets, code = '') => ({
  title,
  objective,
  overview,
  concepts: ['Definitions', 'Examples', 'Architecture', 'Revision'],
  bullets,
  code,
  questions: [`What is the purpose of ${title.toLowerCase()}?`, 'How does this concept support a scalable cloud service?'],
});

const makeModule = (id, number, title, description, objectives, syllabusTopics, relatedResources, relatedExperiments, pageTitles) => ({
  id,
  number,
  title,
  description,
  topics: pageTitles.length,
  learningObjectives: objectives,
  syllabusTopics,
  importantConcepts: ['Cloud concepts', 'Architecture', 'Security', 'Cost awareness'],
  relatedResources,
  relatedExperiments,
  videos: [
    { title: `${title} - Cloud Computing Tutorial`, channel: 'freeCodeCamp.org', url: 'https://www.youtube.com/results?search_query=cloud+computing+tutorial', description: `Overview of ${title.toLowerCase()} concepts and practical applications.` },
  ],
  downloadLink: `/resources/cloud-module-${id}-placeholder.txt`,
  pages: pageTitles.map((pageTitle, index) => makePage(
    pageTitle,
    `Understand ${pageTitle.toLowerCase()} in Cloud Computing.`,
    `This page introduces ${pageTitle.toLowerCase()} and explains how it supports reliable, scalable, and secure cloud solutions.`,
    [
      `Define the purpose of ${pageTitle.toLowerCase()}.`,
      'Compare relevant service or deployment options.',
      'Relate the concept to a practical architecture.',
      'Review security, cost, and availability considerations.',
    ],
    index === 0 ? 'cloud = {\n  provider: "AWS / Azure / GCP",\n  region: "us-east-1",\n  availability: "high"\n}\nprint(cloud)' : '',
  )),
});

export const cloudModules = [
  makeModule(101, 1, 'Cloud Computing Foundations', 'Understand cloud models, service models, virtualization, regions, availability zones, and shared responsibility.', ['Explain cloud service and deployment models.', 'Compare IaaS, PaaS, and SaaS.', 'Describe virtualization and elasticity.', 'Apply shared responsibility and availability concepts.'], ['Cloud computing characteristics', 'Cloud service models', 'Cloud deployment models', 'Virtualization', 'Regions and availability zones', 'Elasticity and scalability', 'Shared responsibility', 'Cloud economics'], ['Cloud foundations guide', 'Virtualization notes', 'Cloud security overview'], [101, 102], ['Introduction and objectives', 'Essential cloud characteristics', 'IaaS, PaaS, and SaaS', 'Public, private, hybrid, and multicloud', 'Virtualization and containers', 'Regions and availability zones', 'Elasticity and high availability', 'Shared responsibility', 'Cost and sustainability', 'Design scenario', 'Practice questions', 'Revision and summary']),
  makeModule(102, 2, 'Virtualization and Containers', 'Learn how virtual machines and containers isolate workloads and improve deployment consistency.', ['Distinguish virtual machines and containers.', 'Explain container images and registries.', 'Use basic Docker workflows.', 'Design a simple containerized service.'], ['Virtualization', 'Hypervisors', 'Virtual machines', 'Container architecture', 'Docker images', 'Container lifecycle', 'Registries', 'Orchestration overview', 'Docker networking', 'Volumes', 'Cloud containers', 'Practical project'], ['Docker documentation', 'Container fundamentals', 'Cloud container services'], [102, 103], ['Introduction and objectives', 'Virtualization principles', 'Virtual machines', 'Container architecture', 'Docker installation', 'Images and Dockerfiles', 'Containers and lifecycle', 'Volumes and networks', 'Container registries', 'Orchestration overview', 'Containerized application project', 'Revision and summary']),
  makeModule(103, 3, 'Cloud Networking and Storage', 'Build knowledge of virtual networks, subnets, routing, DNS, load balancing, and cloud storage classes.', ['Configure logical network components.', 'Compare block, file, and object storage.', 'Explain DNS and load balancing.', 'Choose storage tiers for a workload.'], ['Virtual networks', 'Subnets and IP addressing', 'Routing', 'Security groups', 'DNS', 'Load balancing', 'Object storage', 'Block storage', 'File storage', 'Storage tiers', 'Backup and lifecycle', 'Architecture case study'], ['Cloud networking guide', 'Storage reference', 'Backup and recovery notes'], [104, 105, 106], ['Introduction and objectives', 'Virtual networks', 'Subnets and IP address planning', 'Routing and gateways', 'Security groups and firewalls', 'DNS', 'Load balancing', 'Object storage', 'Block and file storage', 'Storage lifecycle', 'Backup and disaster recovery', 'Architecture exercise']),
  makeModule(104, 4, 'Cloud Security and Identity', 'Apply least privilege, identity management, encryption, monitoring, and compliance practices.', ['Explain identity and access management.', 'Apply least privilege and MFA.', 'Identify encryption requirements.', 'Design logging and incident monitoring.'], ['Identity and authentication', 'Authorization and roles', 'Least privilege', 'Multi-factor authentication', 'Secrets management', 'Encryption at rest and in transit', 'Security monitoring', 'Logging', 'Compliance', 'Threat detection', 'Incident response', 'Security mini-project'], ['IAM guide', 'Encryption overview', 'Cloud monitoring resources'], [107, 108], ['Introduction and objectives', 'Identity versus authorization', 'Users, roles, and policies', 'Least privilege', 'Multi-factor authentication', 'Secrets and key management', 'Encryption', 'Audit logging', 'Monitoring and alerts', 'Compliance', 'Incident response', 'Security exercise']),
  makeModule(105, 5, 'Serverless and Cloud Deployment', 'Explore serverless functions, managed services, CI/CD, infrastructure as code, and deployment observability.', ['Explain serverless execution models.', 'Create a simple function workflow.', 'Describe infrastructure as code.', 'Plan CI/CD deployment and observability.'], ['Serverless computing', 'Functions and events', 'API gateways', 'Managed databases', 'Infrastructure as code', 'CI/CD pipelines', 'Deployment strategies', 'Observability', 'Logs and traces', 'Cost optimization', 'Reliability patterns', 'Capstone project'], ['Serverless reference', 'Infrastructure as code guide', 'CI/CD learning path'], [108], ['Introduction and objectives', 'Serverless concepts', 'Events and triggers', 'API gateways', 'Managed databases', 'Infrastructure as code', 'CI/CD fundamentals', 'Blue-green and rolling deployments', 'Monitoring and observability', 'Cost optimization', 'Reliability patterns', 'Capstone planning']),
];

export const cloudModuleLookup = Object.fromEntries(cloudModules.map((module) => [module.id, module]));
