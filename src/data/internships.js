export const internships = [
  {
    id: 'infosys-springboard',
    slug: 'infosys-springboard',
    organization: 'Infosys Springboard',
    role: 'Intern',
    duration: 'August 2026 – November 2026',
    domain: 'Cybersecurity · Machine Learning',
    summary:
      'Worked on ThreatLens AI, a cybersecurity project focused on identifying phishing URLs and suspicious email-based threats.',
    overview:
      'During the Infosys Springboard internship, I worked on ThreatLens AI — a cybersecurity initiative centered on analyzing URLs and email content to flag phishing patterns and suspicious indicators before they reach end users.',
    projectUndertaken: {
      title: 'ThreatLens AI',
      description:
        'A cybersecurity project focused on identifying phishing URLs and suspicious email-based threats through URL feature inspection and email analysis.',
    },
    responsibilities: [
      'Contributed to the ThreatLens AI project targeting phishing URL and suspicious email detection.',
      'Explored URL structural indicators, heuristic checks, and classification workflows for threat identification.',
      '[Editable placeholder — add your specific sprint deliverables, API modules, or evaluation tasks from this internship]',
    ],
    toolsAndTechnologies: [
      'Cybersecurity Concepts',
      'Phishing URL Analysis',
      'Email Threat Inspection',
      '[Editable placeholder — add exact frameworks, Python/Node libraries, or datasets used]',
    ],
    keyContributions: [
      'Worked on ThreatLens AI threat-detection workflows for phishing URLs and suspicious emails.',
      '[Editable placeholder — describe specific features, models, or backend endpoints you implemented]',
    ],
    learnings: [
      'Gained practical insight into how phishing indicators manifest across URL structures and email headers/content.',
      'Observed how heuristic rules and classification approaches complement each other in threat detection.',
      '[Editable placeholder — add additional technical takeaways or team review learnings]',
    ],
    hasPlaceholderNote: true,
    visualCaption:
      'ThreatLens AI focused on phishing URL and suspicious email analysis (replace with verified project screenshot when available).',
  },
  {
    id: 'tata',
    slug: 'tata',
    organization: 'Tata',
    role: 'Data Visualization Intern',
    duration: 'June 2025 – July 2025',
    domain: 'Data Analytics · Business Intelligence',
    summary:
      'Worked on Power BI dashboards, data cleaning, exploratory analysis and visual reporting.',
    overview:
      'Completed a Data Visualization internship with Tata focused on transforming raw datasets into clear, decision-ready Power BI reports through structured data cleaning and exploratory analysis.',
    projectUndertaken: {
      title: 'Data Cleaning & Power BI Visual Reporting',
      description:
        'Cleaned operational datasets, conducted exploratory data analysis, and designed interactive Power BI dashboards to communicate key trends clearly.',
    },
    responsibilities: [
      'Performed data cleaning and preprocessing to handle inconsistencies and prepare datasets for analysis.',
      'Conducted exploratory data analysis (EDA) to surface meaningful patterns and anomalies.',
      'Built Power BI dashboards and visual reports tailored for clear stakeholder interpretation.',
    ],
    toolsAndTechnologies: [
      'Microsoft Power BI',
      'Data Cleaning',
      'Exploratory Data Analysis',
      'Visual Reporting',
    ],
    keyContributions: [
      'Prepared clean, analysis-ready datasets from raw source files.',
      'Designed Power BI dashboards translating analytical findings into readable visual reports.',
      '[Editable placeholder — add specific business case, KPIs, or dashboard pages you built]',
    ],
    learnings: [
      'Learned how data quality and careful cleaning directly determine the reliability of downstream visualizations.',
      'Practiced choosing clear, uncluttered chart types so visual reports communicate insights without noise.',
    ],
    hasPlaceholderNote: true,
    visualCaption:
      'Power BI reporting & exploratory analysis workflow (replace with sanitized dashboard snapshot if desired).',
  },
];

export function getInternshipBySlug(slug) {
  return internships.find((item) => item.slug === slug);
}
