<template>
  <header class="page-head">
    <p class="kicker">Career</p>
    <h1 class="page-title">Career overview</h1>
  </header>
  <div class="career-layout">
    <nav aria-label="Career sections" class="career-menu glass">
      <a v-for="section in sections" :key="section.id" :href="'#' + section.id">{{
        section.title
      }}</a>
    </nav>
    <div class="career-body">
      <section id="experience">
        <h2 class="section-title">Work experience</h2>
        <component
          :is="job.bullets.length ? 'details' : 'article'"
          v-for="job in work"
          :key="job.company"
          :open="job === firstJobWithBullets || undefined"
          class="record glass"
        >
          <component :is="job.bullets.length ? 'summary' : 'div'" class="job-heading">
            <span class="meta">{{ job.period }}</span>
            <span class="role">{{ job.role }}</span>
            <span class="inst"
              >{{ job.company }}{{ job.location ? ` · ${job.location}` : '' }}</span
            >
          </component>
          <ul v-if="job.bullets.length">
            <li v-for="bullet in job.bullets" :key="bullet">{{ bullet }}</li>
          </ul>
        </component>
      </section>
      <section id="skills">
        <h2 class="section-title">Skills</h2>
        <div class="record glass">
          <div v-for="(items, category) in skills" :key="category" class="skill-group">
            <h3>{{ category }}</h3>
            <div class="pills">
              <span v-for="s in items" :key="s">{{ s }}</span>
            </div>
          </div>
        </div>
      </section>
      <section id="education">
        <h2 class="section-title">Education</h2>
        <article v-for="edu in education" :key="edu.degree" class="record glass">
          <p class="meta">{{ edu.year }}</p>
          <h3>{{ edu.degree }}</h3>
          <p class="inst">{{ edu.institution }} · {{ edu.location }}</p>
          <p>{{ edu.details }}</p>
        </article>
      </section>
      <section id="certifications">
        <h2 class="section-title">Certifications</h2>
        <article v-for="cert in certifications" :key="cert.name" class="record glass">
          <p class="meta">{{ cert.year }}</p>
          <h3>{{ cert.name }}</h3>
          <p class="inst">{{ cert.issuer }}</p>
        </article>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
const sections = [
  { id: 'experience', title: 'Work experience' },
  { id: 'skills', title: 'Skills' },
  { id: 'education', title: 'Education' },
  { id: 'certifications', title: 'Certifications' },
]
const work = [
  {
    role: 'Software Engineer',
    company: 'Nilay Foundation',
    period: 'Dec 2026 – Present',
    bullets: [],
  },
  {
    role: 'Founding Software Engineer',
    company: 'Jaunt',
    location: 'remote',
    period: 'Feb 2026 – Aug 2026',
    bullets: [
      'Owned the end-to-end content ingestion and data-processing pipeline for ~40,000 locations across London and New York, transforming heterogeneous external sources into production-ready geographic, historical, and venue data used by the consumer navigation application.',
      'Designed automated Python workflows to scrape, clean, validate, geotag, deduplicate, and enrich location records using source-of-truth data from multiple external databases and APIs, improving overall data production readiness from 40% to 95%.',
      'Built an AWS ingestion pipeline using Lambda, SQS, and S3 to asynchronously process and store generated content for downstream retrieval by the application.',
      'Integrated Gemini models on Google Cloud with contextual web search to generate and validate location descriptions, historical stories, opening hours, ticket information, accessibility metadata, and other structured attributes while retaining source provenance.',
      'Reduced a largely manual data processing workflow from approximately one month to three days by developing reusable automation that queried PostgreSQL records, identified missing or inconsistent fields, and orchestrated targeted cleanup and enrichment workflows.',
      'Developed validation and regression tests for data-processing scripts and introduced guardrails to detect malformed records, unintended data loss, and incorrect transformations before publishing results to production.',
      'Built a historian-facing timeline and fact-checking workflow to surface chronological inconsistencies and contested facts in AI-enriched data before downstream use.',
      'Extended the ingestion pipeline to support geospatial navigation waypoints and polygon-based geographic data for additional cities, enabling reuse of the same processing architecture across new datasets and product features.',
      'Developed data classification and filtering workflows for food-tour experiences, processing restaurant pricing, cuisine, menus, and other attributes to support personalized tour experiences ranging from grab-and-go to fine dining.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Al Sabahia Trading and Business LLC',
    location: 'Muscat, Oman',
    period: 'Jan 2025 – Feb 2026',
    bullets: [
      'Designed and implemented secure internal software and automation workflows for a 20-employee organization, replacing manual paper-based processes with centralized digital systems.',
      'Built automated reconciliation and logging workflows that reduced manual processing effort by approximately 65–70%, allowing a process previously requiring three people to be completed by one.',
      'Designed and implemented a hybrid backup and disaster-recovery strategy for up to 1 TB of company data, defining a one-working-day recovery point and recovery time objective.',
      'Managed access controls and investigated security incidents across internal systems, performing root-cause analysis on suspicious activity and network alerts using Microsoft security tooling.',
      "Established operational processes for data handling, permissions, backup, incident response, and system maintenance across the organization's internal technology environment.",
    ],
  },
  {
    role: 'Google Summer of Code Mentee',
    company: 'GNU Radio',
    location: 'Remote',
    period: 'Jun 2023 – Aug 2023',
    bullets: [
      'Engineered a standalone GRC component while preserving commit history.',
      'Applied an Agile–Waterfall hybrid process for structured delivery.',
      'Published weekly technical updates via blog posts and GitHub gists.',
    ],
  },
  {
    role: 'Software Engineer Intern',
    company: 'John Deere India Pvt. Ltd.',
    location: 'Pune, India',
    period: 'May 2022 – Jul 2022',
    bullets: [
      'Led a team of three interns developing an internal software-audit platform for engineering repositories, providing a centralized view of active repositories, technology stacks, contributors, and maintenance activity.',
      'Designed REST APIs using Java Spring Boot, GitHub Enterprise APIs, and OpenAPI/Swagger, enabling repository metadata to be queried and presented through a web interface.',
      'Implemented chronological ordering and filter-based views over repository data using appropriate data structures and sorting logic to efficiently organize large result sets for analysis.',
      'Built the frontend using React, providing an interactive interface for engineers to explore repositories and identify ownership and maintenance patterns.',
    ],
  },
]
const firstJobWithBullets = work.find((job) => job.bullets.length)

const skills = {
  'Programming Languages': ['Python', 'TypeScript', 'Java', 'C/C++', 'SQL', 'OCaml'],

  'Web & Backend': [
    'React',
    'Spring Boot',
    'Hono',
    'REST APIs',
    'OpenAPI',
    'Swagger',
    'Cloudflare Workers',
    'Serverless Applications',
  ],

  'Cloud & Infrastructure': [
    'AWS',
    'AWS Lambda',
    'Amazon SQS',
    'Amazon S3',
    'GCP',
    'Docker',
    'Linux',
    'Cloudflare',
  ],

  'AI & Developer Productivity': [
    'AI Agents',
    'AI/LLM Integration',
    'MCP',
    'Model Context Protocol',
    'Prompt Engineering',
    'AI-Assisted Development',
    'AI/LLM Guardrails',
    'Context Engineering',
    'Workflow Automation',
    'AI-Assisted Data Processing',
  ],

  'Testing & Software Quality': [
    'Unit Testing',
    'Regression Testing',
    'Test Automation',
    'Mutation Testing',
    'Static Analysis',
    'Data Validation',
    'Input Validation',
    'Failure Handling',
    'Edge Case Testing',
    'Production Readiness',
  ],

  'Data & Databases': [
    'PostgreSQL',
    'SQL',
    'Data Processing',
    'Data Cleaning',
    'Data Validation',
    'Data Enrichment',
    'Geospatial Data',
    'Geospatial Processing',
  ],

  'Software Engineering': [
    'Data Structures & Algorithms',
    'Distributed Systems',
    'API Design',
    'Debugging',
    'Root-Cause Analysis',
    'System Design',
    'Secure Software Engineering',
    'Automation',
    'Code Review',
    'Production Troubleshooting',
  ],

  'Security Operations': [
    'SIEM Detection Engineering',
    'Threat Hunting & Triage',
    'Phishing Analysis',
    'Incident Response',
    'VAPT',
    'Active Directory Security',
    'Backup & Disaster Recovery (3-2-1)',
  ],

  'Security & Verification': [
    'Formal Verification',
    'Applied Cryptography',
    'Static Analysis',
    'Software Security',
    'Security Testing',
    'Vulnerability Detection',
    'Security Automation',
  ],

  'Tools & Platforms': [
    'Git',
    'GitHub Enterprise',
    'Claude Code',
    'GitHub Copilot',
    'Microsoft Defender',
    'Microsoft Sentinel',
    'Azure Active Directory',
    'Entra ID PIM',
    'Nmap',
    'Wireshark',
    'Metasploit',
    'tcpdump',
    'KQL',
  ],

  'Operating Systems': ['Linux', 'Arch Linux', 'Debian', 'Windows'],
}

const education = [
  {
    degree: 'MSc Advanced Computer Science (Computer Security)',
    institution: 'University of Manchester',
    location: 'Manchester, UK',
    year: 'Dec 2024',
    details:
      'Graduated with Merit (2:1).Focused on computer security, systems, formal verification, and secure software engineering.',
  },
  {
    degree: 'B.Tech in Computer Science',
    institution: 'NIT Rourkela',
    location: 'Odisha, India',
    year: 'May 2023',
    details:
      'Graduated First Class with strong foundations in systems and computer science fundamentals.',
  },
]

const certifications = [
  {
    name: 'Microsoft Certified: Security Operations Analyst Associate (SC-200)',
    issuer: 'Microsoft',
    year: 'AUG 2026',
  },
  { name: 'CompTIA Security+', issuer: 'CompTIA', year: 'Mar 2025' },
  { name: 'Certified in Cybersecurity (CC)', issuer: 'ISC2', year: 'Mar 2024' },
]
</script>

<style scoped>
.career-layout {
  display: grid;
  grid-template-columns: minmax(170px, 0.32fr) 1fr;
  gap: clamp(24px, 4vw, 60px);
}
.career-menu {
  position: sticky;
  top: 18px;
  align-self: start;
  padding: 10px;
  display: grid;
  border-radius: 18px;
}
.career-menu a {
  padding: 12px;
  border-radius: 9px;
  text-decoration: none;
  font-size: 0.92rem;
}
.career-menu a:hover {
  background: var(--tint);
}
.career-body {
  min-width: 0;
}
section {
  scroll-margin-top: 16px;
}
section + section {
  margin-top: 44px;
}
h2 {
  margin-bottom: 20px;
}
.record {
  padding: clamp(20px, 2.9vw, 34px);
  margin-bottom: 12px;
}
summary {
  cursor: pointer;
  list-style: none;
  position: relative;
  padding-right: 35px;
}
summary::-webkit-details-marker {
  display: none;
}
summary::after {
  content: '+';
  position: absolute;
  top: 0;
  right: 0;
  border: 1px solid var(--line);
  width: 26px;
  height: 26px;
  display: grid;
  place-items: center;
  border-radius: 50%;
}
details[open] summary::after {
  content: '−';
}
.job-heading span {
  display: block;
}
.meta {
  color: var(--accent);
  font: 0.74rem/1.5 var(--mono);
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin-bottom: 8px;
}
h3,
.role {
  font: 400 1.5rem/1.2 var(--serif);
  letter-spacing: -0.025em;
}
.inst {
  color: var(--muted);
  font-size: 0.94rem;
  margin-top: 6px;
}
ul {
  margin: 20px 0 0;
  padding: 18px 0 0 18px;
  border-top: 1px solid var(--line);
}
li,
.record > p:last-child {
  color: var(--muted);
}
li + li {
  margin-top: 0.65rem;
}
.skill-group + .skill-group {
  border-top: 1px solid var(--line);
  margin-top: 20px;
  padding-top: 20px;
}
.pills {
  display: flex;
  gap: 7px;
  flex-wrap: wrap;
  margin-top: 10px;
}
.pills span {
  padding: 5px 10px;
  font-size: 0.82rem;
  background: var(--tint);
  border-radius: 20px;
}
@media (max-width: 700px) {
  .career-layout {
    grid-template-columns: 1fr;
  }
  .career-menu {
    position: static;
    display: flex;
    flex-wrap: wrap;
  }
  .career-menu a {
    padding: 8px;
  }
}
</style>
