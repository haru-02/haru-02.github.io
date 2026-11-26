export const projects = [
  {
    name: 'Paytm Lifeline',
    id: 'paytm-lifeline',
    featuredOrder: 4,
    category: 'Top 12 finalist · Jury selection',
    stack: 'Python • Sarvam AI • Document analysis',
    description:
      'Built a prototype that helps families prepare a health insurance claim after a hospital stay. It matches hospital bill items to policy clauses and drafts a reimbursement request with citations patients can check. A simulated settlement shows how a caregiver can question an unexplained deduction.',
    recognition:
      'Top 12 finalist and jury selection winner at the Paytm Build for India AI Hackathon in Chennai.',
    demo: null,
    repo: 'https://github.com/haru-02/lifeline',
    pitch: 'https://github.com/haru-02/lifeline/blob/main/docs/presentation/pitch.md',
    image: '/paytm-lifeline.png',
  },
  {
    name: 'Wraiter',
    id: 'wraiter',
    featuredOrder: 1,
    category: 'AI Engineering',
    stack: 'Cloudflare Workers • AI • BHVR Stack (Bun, Hono, Vite+React) • TypeScript',
    description:
      'A full-stack AI-powered text editor built with Cloudflare Workers. Features streaming AI chat, real-time file management, and a fully serverless backend using D1 and Workers AI.',
    demo: 'https://wraiter-9xs.pages.dev/',
    repo: 'https://github.com/haru-02/cf_ai_wraiter',
    image: '/wraiter.png',
  },
  {
    name: 'Desert Monkey',
    id: 'desert-monkey',
    featuredOrder: 2,
    category: 'Language Design',
    stack: 'OCaml • Dune • Alcotest • Systems Programming',
    description:
      'A full functional interpreter built from scratch in OCaml supporting functions, recursion, lists, conditionals, and error handling. Includes a full test suite using Alcotest.',
    demo: null,
    repo: 'https://github.com/haru-02/desert_monkey',
    image: '/desert_monkey.png',
  },
  {
    name: 'ESBMC Python Frontend & static analysis',
    id: 'esbmc',
    featuredOrder: 3,
    category: 'Formal Verification',
    stack: 'C++ • Python • SMT Solvers • Static Analysis',
    description:
      'Enhanced ESBMC’s Python backend by converting Python code to SMT formulas for vulnerability detection. Added support for type annotations, range loops, and mutation tests.',
    demo: null,
    repo: 'https://github.com/haru-02/esbmc',
    image: '/esbmc.png',
  },
  {
    name: 'Anomaly Detection System',
    stack: 'Python • Pandas • Numpy • Real-time Analytics',
    description:
      'A real-time anomaly detection engine for continuous data streams, using STL decomposition to handle concept drift and seasonal variation. Built for high throughput.',
    demo: null,
    repo: 'http://github.com/haru-02/data-stream-anomaly',
    image: '/anomaly.png',
  },
  {
    name: 'Secure mobile payment system',
    stack: 'Cryptography • Maths • System design • Protocol',
    description:
      'The project entails a whitepaper design for a secure mobile payment system for a vending machine, using the most minimum features available, without any shared keys between the user and the vending machine.',
    demo: null,
    repo: 'https://github.com/haru-02/cybersecurity-projects/blob/main/secure-mobile-payment.pdf',
    image: '/payment.png',
  },
  {
    name: 'System Governance portfolio',
    stack: 'System Governance • Audit • System design • Risk analysis',
    description:
      'A 70 page system design and governance report of a traffic offense record system presented to a panel of KPMG analysts with a team.',
    demo: null,
    repo: 'https://github.com/haru-02/cybersecurity-projects/blob/main/SystemsPortfolio.pdf',
    image: '/governance.png',
  },
  {
    name: 'Penetration Test Report',
    stack: 'Nmap, Wireshark, Metasploit',
    description:
      'Conducted a penetration test against a live AWS server, identifying multiple vulnerabilities using Nmap, Wireshark and Metasploit.     • Produced a severity-ranked report with remediation recommendations to strengthen the security posture.',
    demo: null,
    repo: 'https://github.com/haru-02/cybersecurity-projects/blob/main/pentest-report.pdf',
    image: '/pentest.png',
  },
]

export const talks = [
  {
    name: 'Asura Insights',
    stack: 'Cybersecurity • Software Engineering • Secure solutions • Design Principles',
    description:
      'A bunch of articles written by me, and published to asura insights on topics of cybersecurity, software engineering, secure solutions',
    demo: null,
    repo: 'https://asurainsights.com/',
    image: '/asura.webp',
  },
  {
    name: 'Bsides Leeds',
    stack: 'Talk • Software Engineering • Secure solutions • Design Principles',
    description: 'A talk about why you should formally verify most of your code.',
    demo: null,
    repo: 'https://youtu.be/_Je1Bs_rsVo?si=hrVr-pSNW4l9nMxe',
    image: '/BsidesLeeds.jpeg',
  },
]
