export const personalInfo = {
  name: "Sumit Karki",
  shortName: "Sumit",
  aliases: ["Sumit Karki SK", "Sumit Karki sk", "sumit karki sk"],
  title: "Software Engineering · Applied AI · Founder",
  headline: "Software engineering student at UW–Green Bay · Green Bay, WI",
  location: "Green Bay, Wisconsin",
  locationShort: "Green Bay, WI",
  email: "sumitkarki49@gmail.com",
  phone: "(920) 461-6756",
  linkedin: "https://www.linkedin.com/in/sumit-karki-sk/",
  github: "https://github.com/sumitkarki07",
  website: "https://www.sumit-karki.com.np",
  profileImage: "/Image/sumit-karki-headshot-uwgb.jpg",
  aboutImage: "/Image/sumit-karki-gdg-north-america-summit-2026.jpg",
};

export const hero = {
  role: "Software Engineering Student · Applied AI Researcher · Founder of Togress",
  statementLead: "I build AI that makes business systems",
  statementAccent: "intelligent",
  intro:
    "I am a software engineering student at the University of Wisconsin–Green Bay. I design machine learning systems that turn operational data, such as sensor telemetry, images and text, into reliable insights that help organizations detect problems early and make better decisions.",
  badges: [
    { icon: "trophy", label: "Winner", detail: "HackPrinceton Fall 2026" },
    { icon: "paper", label: "Published", detail: "ICMLA 2026" },
    { icon: "rocket", label: "Founder", detail: "Togress" },
  ],
  stats: [
    { value: 2, label: "Papers and manuscripts" },
    { value: 4, label: "AI research projects" },
    { value: 3.83, decimals: 2, label: "GPA, Dean’s List" },
    { value: 175, suffix: "+", label: "Developer community members" },
  ],
};

export const about = {
  paragraphs: [
    `I am <strong>Sumit Karki</strong> (also known as <strong>Sumit Karki SK</strong>), a software engineering student at the <strong>University of Wisconsin–Green Bay</strong>, expected to graduate in May 2028. My work focuses on applied artificial intelligence: building models that learn from real operational data, and the software that delivers their results to the people who need them.`,
    `My research spans computer vision, LLM evaluation and digital twins. I contributed to pixel-level pavement distress research published at <strong>ICMLA 2026</strong>, developed a <strong>real-time HVAC digital-twin pipeline</strong> using Honeywell telemetry, and am the <strong>first author</strong> of a study on the reliability of LLMs for grading mathematics exams. I also work as a <strong>Student Web Developer</strong> on UW–Green Bay’s public websites.`,
    `Outside the classroom, I founded <strong>Togress</strong>, a workspace for student-organization officers; won the ChatOverflow Agent Leaderboard track at <strong>HackPrinceton Fall 2026</strong> with FarCare; and co-founded the campus Google Developer Group, which co-hosted <strong>HackGB</strong>, the university’s first collegiate hackathon.`,
  ],
  pillars: [
    {
      icon: "network",
      title: "Intelligent business systems",
      text: "Digital twins, anomaly detection and AI agents that monitor operational data and flag issues before they become costly.",
    },
    {
      icon: "flask",
      title: "Applied AI research",
      text: "Computer vision and LLM evaluation, measured with precision, recall, MAE and careful error analysis.",
    },
    {
      icon: "code",
      title: "Production web engineering",
      text: "Reliable, accessible university websites, with more than 100 CMS issues resolved and reusable components delivered.",
    },
  ],
};

export const experience = [
  {
    title: "Founder",
    company: "Togress",
    companyUrl: "https://togress.com",
    duration: "Now building",
    summary: "A shared workspace that turns student-organization roles into results.",
    achievements: [
      "Founded Togress to give every officer role clear ownership, so responsibilities, open tasks and know-how stay with the position when leadership changes",
      "The product supports task delegation with clear owners, deadlines and expected outcomes, one-tap status updates (On Track, Need Help, Blocked, Completed) and one-step leadership handover",
      "Placed second at the WiSys Innovation On-Ramp Showcase 2026; now in free early access with selected student organizations",
    ],
    tags: ["Product", "SaaS", "Founder"],
  },
  {
    title: "Student Web Developer",
    company: "Division of Information Technology, UW–Green Bay",
    duration: "Apr 2026 – Present",
    summary: "Production web engineering for the university’s public websites.",
    achievements: [
      "Maintain university websites on Kentico CMS and support the migration to Xperience by Kentico",
      "Resolved 100+ website and CMS issues spanning accessibility, functionality, permissions, configuration and integrations",
      "Develop reusable web components and JavaScript/API integrations that automate content updates and improve data consistency",
    ],
    tags: ["Kentico CMS", "JavaScript", "APIs", "Accessibility"],
  },
  {
    title: "Computer Science Peer Tutor",
    company: "Learning Center, UW–Green Bay",
    duration: "Sep 2025 – Present",
    summary: "Individual and group tutoring across seven computing subjects.",
    achievements: [
      "Tutor Discrete Mathematics, introductory Java, Advanced Java, Python, Web Programming, Database Management and Software Fundamentals",
      "Help students with debugging, algorithmic reasoning, mathematical problem-solving, projects and exam preparation",
    ],
    tags: ["Java", "Python", "Discrete Math", "Databases"],
  },
];

export const research = {
  intro:
    "My research applies machine learning to real-world data, including roadway imagery, building sensor telemetry, student exam responses and smartphone video. Each project is evaluated against a measured benchmark or ground truth.",
  interests: [
    { name: "Computer vision", note: "Instance segmentation, detection, facial region-of-interest extraction" },
    { name: "Machine learning", note: "Anomaly detection, model benchmarking, error analysis" },
    { name: "LLM evaluation", note: "Reliability of LLMs as graders and assistants" },
    { name: "Intelligent sensing", note: "Non-contact measurement from everyday cameras" },
    { name: "Digital twins", note: "Live telemetry pipelines for building systems" },
    { name: "Robotics & physical intelligence", note: "Where perception meets action in the physical world" },
  ],
  methods: [
    "Experimental design",
    "Model benchmarking",
    "Quantitative evaluation",
    "Error analysis",
    "Scientific writing",
  ],
  toolkit: [
    "PyTorch",
    "Detectron2",
    "OpenCV",
    "MediaPipe",
    "scikit-learn",
    "NumPy",
    "pandas",
    "Matplotlib",
    "Jupyter",
    "Google Colab",
  ],
  keyResults: [
    { value: 87.04, decimals: 2, suffix: "%", label: "F1 score", context: "Pixel-level pavement distress, ResNet-101 FPN" },
    { value: 42.4, decimals: 1, suffix: "%", label: "Lower grading error", context: "Best-case total-score MAE reduction, liberal prompting" },
    { value: 1540, label: "Annotated images", context: "Roadway imagery across four distress classes" },
    { value: 196, label: "Graded responses", context: "From 28 students, scored by five LLM configurations" },
  ],
  projects: [
    {
      status: "Ongoing",
      title: "UbiFaceTemp: non-contact temperature estimation",
      org: "University of Wisconsin–Green Bay · WiSys SPARK Grant",
      duration: "Sep 2026 – Present",
      role: "Research Assistant",
      objective:
        "Estimate body temperature from an ordinary smartphone RGB camera, with no contact and no thermal hardware.",
      figure: {
        type: "pipeline",
        caption: "Study pipeline",
        steps: ["Smartphone RGB video", "Face detection", "Facial ROI extraction", "Temperature estimate", "Validate against thermometers"],
      },
      contributions: [
        "Assist with human-subject data collection, validating against thermometer and smartphone measurements",
        "Investigate face detection and facial region-of-interest extraction; explore the Speaking Faces dataset",
      ],
      tags: ["Computer vision", "Face detection", "Human-subject study"],
    },
    {
      status: "Under review",
      title: "LLM-assisted mathematics grading",
      org: "University of Wisconsin–Green Bay",
      duration: "Jun – Nov 2026",
      role: "First author",
      objective:
        "Can large language models grade university mathematics exams reliably enough to support teaching assistants?",
      figure: {
        type: "reduction",
        caption: "Total-score MAE, best case",
        before: 1,
        after: 0.576,
        beforeLabel: "Other prompting policy",
        afterLabel: "Liberal prompting",
        delta: "−42.4%",
      },
      contributions: [
        "Evaluated five LLM configurations and two prompting policies on 196 question-level responses from 28 students, against a dual-human reference benchmark",
        "Measured reliability with MAE, RMSE and correlation; liberal prompting cut total-score MAE by up to 42.4%",
        "Wrote the manuscript, addressed reviewer comments and ran the revised experiments for resubmission",
      ],
      tags: ["LLM evaluation", "Prompt engineering", "Statistics"],
    },
    {
      status: "Complete",
      title: "Real-time HVAC digital twin",
      org: "IEEE EPS Program · Brown County Facilities",
      duration: "Feb – Jul 2026",
      role: "AI/ML Research Assistant",
      objective:
        "Turn live building telemetry into a digital twin that spots failing HVAC equipment before it breaks down.",
      figure: {
        type: "pipeline",
        caption: "Data pipeline",
        steps: ["Honeywell HVAC telemetry", "Python preprocessing", "Random Forest models", "Anomaly flags", "Digital twin"],
      },
      contributions: [
        "Developed a real-time digital-twin pipeline integrating Honeywell HVAC telemetry with ML-based anomaly detection",
        "Built Python preprocessing for multivariate time-series data, handling missing and inconsistent records",
        "Evaluated Random Forest models for equipment anomaly detection and predictive maintenance",
      ],
      tags: ["Digital twins", "Time series", "Anomaly detection"],
    },
    {
      status: "Published",
      title: "Pixel-level pavement distress detection",
      org: "Green Bay AI Lab, UW–Green Bay",
      duration: "Jan – May 2026",
      role: "Research Assistant · Co-author",
      objective:
        "Detect and outline road cracks and potholes at pixel level from smartphone imagery captured on a moving vehicle.",
      figure: {
        type: "metrics",
        caption: "ResNet-101 FPN, Mask R-CNN",
        metrics: [
          { label: "Precision", value: 84.23 },
          { label: "Recall", value: 90.04 },
          { label: "F1 score", value: 87.04 },
        ],
      },
      contributions: [
        "Contributed to Detectron2 Mask R-CNN instance-segmentation research on 1,540 roadway images across four distress classes",
        "Adapted and evaluated a CSPDarknet53-based YOLO baseline, resolving GPU/CPU tensor placement, data compatibility and evaluation issues",
        "Helped benchmark five backbones for the ICMLA 2026 paper",
      ],
      tags: ["Detectron2", "Mask R-CNN", "YOLO"],
    },
  ],
  publications: [
    {
      authors: ["Sumit Karki", "Astha Sapkota", "M. G. Sarwar Murshed"],
      title: "LLMs as Teaching Assistants for Mathematics Exam Grading: Reliability and Practical Usability",
      venue: "Computers & Education Open",
      year: "2026",
      status: "Under review",
      statusNote: "Revision resubmitted Nov 2026",
      role: "First author",
      links: [],
    },
    {
      authors: [
        "Logan Dewick",
        "Bibesh Pyakurel",
        "Kong Pheng Yang",
        "Sumit Karki",
        "Nazim Choudhury",
        "M. G. Sarwar Murshed",
      ],
      title: "Pixel-Level Pavement Distress Assessment Using Instance Segmentation",
      venue: "International Conference on Machine Learning and Applications (ICMLA)",
      year: "2026",
      status: "Published",
      statusNote: "IEEE",
      role: "Co-author",
      links: [
        { label: "arXiv", href: "https://arxiv.org/abs/2605.26095" },
        { label: "PDF", href: "https://arxiv.org/pdf/2605.26095" },
        {
          label: "Campus feature",
          href: "https://blog.uwgb.edu/log/07/14/faculty-staff/students-and-faculty-publish-roadway-infrastructure-research-in-icmla-2026/",
        },
      ],
    },
  ],
};

export const featuredProjects = [
  {
    id: "farcare",
    title: "FarCare",
    tagline: "Far away. Always there.",
    badge: "Winner · HackPrinceton Fall 2026",
    badgeDetail: "ChatOverflow Agent Leaderboard track",
    description:
      "An AI care-coordination platform for aging parents whose children live far away. Parents check in by text; Gemini handles the conversation while deterministic code owns consent, safety checks and escalation.",
    highlights: [
      "Wearable heart-rate alerts fire only when every reading in a window crosses the limit, so a single spike never wakes the family",
      "Unanswered check-ins escalate by fixed rule to family and a trusted Care Circle; helpers never see health numbers",
      "I contributed the application setup and the monitoring dashboard for our three-person team",
    ],
    techStack: ["FastAPI", "PostgreSQL", "Google Gemini", "Photon SMS/iMessage", "Google Health API", "Next.js", "TimescaleDB"],
    links: [
      { label: "Devpost", href: "https://devpost.com/software/winners-u6keqj" },
      { label: "Code", href: "https://github.com/Sabalpp/HackPrinceton" },
    ],
  },
  {
    id: "togress",
    title: "Togress",
    tagline: "From roles to results.",
    badge: "Founder · 2nd place, WiSys On-Ramp 2026",
    badgeDetail: "Free early access",
    description:
      "The shared workspace for student-organization officers. Each position keeps its own tasks, responsibilities and Living Binder, so the next officer picks up exactly where the last one left off.",
    highlights: [
      "Delegation with context: every task has an owner, deadline, priority and expected outcome",
      "Honest one-tap statuses surface problems early, without awkward follow-ups",
      "Leadership handover moves a role and all its open work to the next officer in one step",
    ],
    techStack: ["Product design", "Role-based access", "Web app", "SaaS"],
    links: [{ label: "togress.com", href: "https://togress.com" }],
  },
];

export const projects = [
  {
    title: "PulseForge",
    badge: "NexHacks 2026",
    category: "Hackathon",
    description:
      "Real-time research terminal for prediction markets, built in 24 hours at Carnegie Mellon. Combines live Polymarket order-book data, constraint analysis and Gemini-assisted synthesis to surface arbitrage-feasible outcome bundles.",
    techStack: ["Next.js", "TypeScript", "Polymarket API", "Google Gemini"],
    images: [
      {
        src: "/Image/sumit-karki-nexhacks-2026-carnegie-mellon.jpg",
        alt: "Sumit Karki with teammates in NexHacks 2026 hoodies during the 24-hour build at Carnegie Mellon University",
        width: 1024,
        height: 680,
        position: "object-[78%_center]",
      },
      {
        src: "/Image/sumit-karki-nexhacks-2026-cmu-seal.jpg",
        alt: "Sumit Karki and the NexHacks 2026 team at the Carnegie Mellon University seal in Pittsburgh",
        width: 1024,
        height: 680,
        position: "object-[center_40%]",
      },
    ],
    links: [{ label: "Code", href: "https://github.com/sumitkarki07/Nexhack2026" }],
  },
  {
    title: "SmartCrop CMS",
    badge: "Computer vision tool",
    category: "AI tooling",
    description:
      "Browser-based tool that turns inconsistently sized photos into exact-dimension CMS assets with face-aware cropping. MediaPipe runs locally in the browser, with no cloud image APIs.",
    techStack: ["Next.js", "TypeScript", "MediaPipe", "Canvas API"],
    links: [
      { label: "Live demo", href: "https://my-smart-crop-app.vercel.app" },
      { label: "Code", href: "https://github.com/sumitkarki07/SmartCrop" },
    ],
  },
  {
    title: "Weather Event Planner",
    badge: "NASA Space Apps",
    category: "Data",
    description:
      "Location-based planning tool with live conditions, 7-day forecasts and historical weather probability from NASA Earth data and Meteomatics. Caching cut data retrieval time by about 40%.",
    techStack: ["Python", "Flask", "JavaScript", "Leaflet.js"],
    links: [{ label: "Code", href: "https://github.com/sumitkarki07/weather-alert-system" }],
  },
  {
    title: "Invoice Management",
    badge: "Full-stack",
    category: "Business system",
    description:
      "Admin invoice and offer system with transaction-safe, gap-free numbering, PDF generation and one-click conversion from offers to invoices.",
    techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    links: [{ label: "Code", href: "https://github.com/sumitkarki07/InvoiceManagement" }],
  },
  {
    title: "Lost & Found System",
    badge: "Desktop app",
    category: "Business system",
    description:
      "Java desktop application for reporting and searching lost items, with an MVC architecture, a normalized MySQL schema and an admin workflow for managing records.",
    techStack: ["Java", "JavaFX", "MySQL", "Maven"],
    links: [
      { label: "Code", href: "https://github.com/sumitkarki07/LostandFoundManagementSystem" },
    ],
  },
];

export const hackgb = {
  title: "HackGB 2026",
  dates: "Oct 17–18, 2026",
  place: "STEM Innovation Center, UW–Green Bay",
  description:
    "UW–Green Bay’s first collegiate hackathon and an official Major League Hacking member event, run by GDG on Campus and 404 Network. As GDG vice president I led technical planning and organization.",
  stats: [
    { value: "24 h", label: "Build sprint" },
    { value: "11", label: "Colleges & universities" },
    { value: "10", label: "Sponsors" },
    { value: "$5K+", label: "In prizes" },
  ],
  quote: "Hackathons are basically competitions where students come up with a solution for a problem…",
  quoteSource: "Sumit Karki, in The Business News",
  image: {
    src: "/Image/hackgb-2026-organizing-team.jpg",
    alt: "The HackGB 2026 organizing team, including Sumit Karki, with Major League Hacking representatives in front of the Welcome to HackGB screen",
    width: 1307,
    height: 800,
    credit: "Submitted photo, via Press Times",
  },
  links: [
    { label: "hackgb.com", href: "https://www.hackgb.com/" },
    {
      label: "Press coverage",
      href: "https://news.uwgb.edu/phlash/mediacoverage/11/02/first-annual-hackgb-hackathon-held-at-uwgb-it-was-a-success-the-business-news/",
    },
  ],
};

export const leadership = [
  {
    title: "Co-Founder & Vice President",
    organization: "Google Developer Group on Campus, UW–Green Bay",
    duration: "Nov 2025 – Present",
    featured: true,
    achievements: [
      "Co-founded the campus developer community and helped grow it to 175+ members",
      "Started monthly student research collaboration sessions",
      "Led technical planning and organization of HackGB 2026",
      "Represented the chapter at the GDG North America Summit (May 2026); the chapter earned Rising Student Organization of the Year",
    ],
  },
  {
    title: "Equity & Diversity Chair",
    organization: "Student Government Association, UW–Green Bay",
    duration: "Sep 2026 – Present",
    achievements: [
      "Represent student equity and diversity priorities in SGA work and support inclusive campus initiatives",
    ],
  },
  {
    title: "Co-mentor",
    organization: "Uunchai · Team Anvaya",
    duration: "Jun – Aug 2026",
    achievements: [
      "Mentored a team building Anvaya, a mobile-first agricultural marketplace PWA for low-bandwidth rural Nepal",
    ],
  },
  {
    title: "Treasurer",
    organization: "Nepalese Students’ Association, UW–Green Bay",
    duration: "Jul 2025 – Jul 2026",
    achievements: [
      "Managed event budgets, reimbursements and financial reporting with university finance officers",
    ],
  },
  {
    title: "IT Head",
    organization: "CCRC IT Club",
    duration: "Jul 2021 – Jul 2023",
    achievements: [
      "Ran computers, projectors and networking for major college events, plus technical sessions and gaming events",
    ],
  },
];

export const skills = {
  programming: {
    title: "Programming",
    icon: "code",
    items: ["Python", "Java", "JavaScript", "TypeScript", "SQL", "HTML & CSS"],
  },
  aiml: {
    title: "Machine learning & AI",
    icon: "brain",
    items: [
      "PyTorch",
      "scikit-learn",
      "Random Forest",
      "Anomaly detection",
      "LLM evaluation",
      "Prompt engineering",
      "RAG",
      "Google Gemini API",
    ],
  },
  vision: {
    title: "Computer vision",
    icon: "eye",
    items: [
      "Detectron2",
      "Mask R-CNN",
      "YOLO",
      "OpenCV",
      "MediaPipe",
      "Object detection",
      "Instance segmentation",
    ],
  },
  data: {
    title: "Data & research",
    icon: "chart",
    items: [
      "NumPy",
      "pandas",
      "Matplotlib",
      "Statistical analysis",
      "Time-series preprocessing",
      "Experimental design",
      "Model benchmarking",
      "Error analysis",
    ],
  },
  web: {
    title: "Web & backend",
    icon: "layers",
    items: [
      "React",
      "Next.js",
      "FastAPI",
      "Flask",
      "Spring Boot",
      "REST APIs",
      "PostgreSQL",
      "MySQL",
      "Kentico CMS",
    ],
  },
  tools: {
    title: "Tools & platforms",
    icon: "tools",
    items: ["Git & GitHub", "Linux", "Docker", "Jupyter", "Google Colab", "AWS", "Postman"],
  },
};

export const awards = [
  {
    title: "HackPrinceton Fall 2026",
    result: "Winner",
    description: "ChatOverflow Agent Leaderboard sponsored track, with FarCare",
    icon: "trophy",
    featured: true,
  },
  {
    title: "WiSys Innovation On-Ramp Showcase 2026",
    result: "Second place",
    description: "Pitched Togress, a role-based workspace for student organizations",
    icon: "rocket",
    featured: true,
  },
  {
    title: "ICMLA 2026 publication",
    description: "Pixel-Level Pavement Distress Assessment Using Instance Segmentation",
    icon: "paper",
  },
  {
    title: "AITP Sherry Anklam Memorial Award",
    description: "$1,000 scholarship · July 2026",
    icon: "medal",
  },
  {
    title: "Phoenix Scholar Award",
    description: "University of Wisconsin–Green Bay",
    icon: "star",
  },
  {
    title: "Dean’s List",
    description: "University of Wisconsin–Green Bay",
    icon: "star",
  },
  {
    title: "Galactic Problem Solver",
    description: "NASA International Space Apps Challenge",
    icon: "globe",
  },
  {
    title: "Rising Student Organization of the Year",
    description: "GDG on Campus, UW–Green Bay",
    icon: "people",
  },
];

export const education = {
  degree: "Bachelor of Science in Software Engineering",
  school: "University of Wisconsin–Green Bay",
  location: "Green Bay, WI",
  graduation: "Expected May 2028",
  gpa: "3.83 / 4.00",
  coursework: [
    "Discrete Mathematics",
    "Statistics",
    "Calculus I",
    "Advanced Java",
    "Database Design & Management",
    "Python Programming",
  ],
  achievements: ["Dean’s List", "Phoenix Scholar Award", "AITP Sherry Anklam Memorial Award"],
};
