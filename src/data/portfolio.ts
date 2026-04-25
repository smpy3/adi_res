// This file centralizes all portfolio content (profile, projects, skills, experience) in one place.
export type Project = {
  title: string;
  period: string;
  summary: string;
  href: string;
  tags: string[];
  impact: string;
};

export type ProjectCategory = {
  name: string;
  eyebrow: string;
  description: string;
  projects: Project[];
};

export type TimelineItem = {
  title: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
};

export const profile = {
  name: "Aditya Modi",
  role: "Senior Python Developer | AI Engineer | Data & Analytics",
  location: "Toronto, Canada",
  email: "smiami100@gmail.com",
  intro:
    "I build AI assistants, data products, and automation that ship cleanly and hold up in real business environments.",
  heroLines: [
    "10+ years building Python, analytics, and banking technology solutions.",
    "From executive dashboards to live AI assistants, I turn technical depth into visible business outcomes.",
  ],
  cta: {
    primaryLabel: "Email Me",
    primaryHref: "mailto:smiami100@gmail.com?subject=Role%20Opportunity%20-%20Aditya%20Modi",
    secondaryLabel: "View Projects",
    secondaryHref: "#projects",
  },
};

export const stats = [
  { label: "Years shipping solutions", value: "10+" },
  { label: "Processes automated", value: "30+" },
  { label: "Dashboards and reports", value: "20+" },
  { label: "Domains served", value: "Banking, AI, Web" },
];

export const specialties = [
  "AI Assistants and Chatbots",
  "Python Automation",
  "LLM Product Prototyping",
  "Dashboard and Insights Engineering",
  "Banking Technology Delivery",
  "Data Platform Workflows",
];

export const projectCategories: ProjectCategory[] = [
  {
    name: "AI Applications",
    eyebrow: "Featured",
    description:
      "Client-facing AI products that turn reasoning, automation, and live data into polished experiences.",
    projects: [
      {
        title: "AI Budget",
        period: "2025 - Present",
        summary:
          "An AI budgeting app that helps users understand allocation logic, tradeoffs, and practical next steps.",
        href: "https://aibudget.pythonanywhere.com/",
        tags: ["Python", "AI", "Decision Support"],
        impact: "Shows practical personal-finance reasoning in a clean, usable product.",
      },
      {
        title: "TradePulse AI",
        period: "03/2025 - Present",
        summary:
          "A real-time trading assistant that consumes live market signals and generates strategy-based trade guidance.",
        href: "https://stocktrader-aqyu8rxmznxqu4rexfqpde.streamlit.app/",
        tags: ["Streamlit", "Live Data", "AI Assistant"],
        impact: "Demonstrates live inputs, actionable signals, and fast decision support.",
      },
      {
        title: "Budget Allocator Chatbot",
        period: "2025",
        summary:
          "A Hugging Face chatbot that helps users allocate budgets with structured financial reasoning.",
        href: "https://huggingface.co/spaces/smiamiaz/budget-allocator-chatbot",
        tags: ["Hugging Face", "LLM", "Finance"],
        impact: "Makes AI reasoning tangible for clients looking for focused assistants.",
      },
    ],
  },
  {
    name: "Intelligent Assistants",
    eyebrow: "AI Systems",
    description:
      "Applied AI work built to answer questions, guide users, and turn data into clear action.",
    projects: [
      {
        title: "Financial Q&A Chatbot",
        period: "2025",
        summary:
          "A financial assistant that blends budgeting logic, probabilistic reasoning, and decision support.",
        href: "https://aibudget.pythonanywhere.com/",
        tags: ["LLM", "Reasoning", "Finance"],
        impact: "Highlights AI product thinking beyond basic chat UI.",
      },
      {
        title: "TradePulse AI",
        period: "03/2025 - Present",
        summary:
          "Live trading workflows and strategy signals packaged into a sharp assistant experience.",
        href: "https://stocktrader-aqyu8rxmznxqu4rexfqpde.streamlit.app/",
        tags: ["Trading", "Signals", "Automation"],
        impact: "Useful example for clients wanting AI on top of live operational data.",
      },
    ],
  },
  {
    name: "Web Development",
    eyebrow: "Digital Presence",
    description:
      "Responsive websites built for brand clarity, trust, and conversion across different industries.",
    projects: [
      {
        title: "SAK Diamonds",
        period: "2024",
        summary:
          "A polished jewelry site focused on product presentation, trust, and elegant browsing.",
        href: "https://smpy3.github.io/sak/",
        tags: ["Frontend", "Responsive UI", "Luxury Retail"],
        impact: "Shows strong visual design for premium product businesses.",
      },
      {
        title: "Modi Orthopedic Hospital",
        period: "2024",
        summary:
          "A healthcare website designed to present services clearly and improve digital discoverability.",
        href: "https://smpy3.github.io/modi_hospital/",
        tags: ["Healthcare", "Responsive UI", "Brand Presence"],
        impact: "Demonstrates work across service businesses, not just tech products.",
      },
      {
        title: "GM Jewels",
        period: "2024",
        summary:
          "A responsive jewelry showcase site built to elevate product discovery and digital presentation.",
        href: "https://smpy3.github.io/gm_jewel/",
        tags: ["Showcase Site", "Frontend", "Product Discovery"],
        impact: "Adds breadth to your client-facing portfolio.",
      },
      {
        title: "Sour Candy",
        period: "2024",
        summary:
          "A responsive sour candy showcase site built to elevate product discovery and digital presentation.",
        href: "https://smpy3.github.io/sour_candy/",
        tags: ["Showcase Site", "Frontend", "Product Discovery"],
        impact: "Adds breadth to your client-facing portfolio.",
      },
    ],
  },
];

export const timeline: TimelineItem[] = [
  {
    title: "Senior Business Insights Analyst - AML",
    company: "TD Bank Group",
    period: "06/2024 - Present",
    location: "Toronto, Canada",
    bullets: [
      "Built executive dashboards for board-level AML decision making.",
      "Led AML technology solution delivery across teams and controls.",
      "Automated 10+ processes to improve reporting speed and efficiency.",
    ],
  },
  {
    title: "Bus Sys Analytics Specialist (L-10)",
    company: "TD Bank Group",
    period: "04/2021 - Present",
    location: "Toronto, Canada",
    bullets: [
      "Worked as a senior system analyst and guided the team independently.",
      "Built 20+ dashboards and metrics reports used by executive stakeholders.",
      "Developed and managed architecture backend workflows, automation, and database delivery.",
    ],
  },
  {
    title: "Senior IT Developer",
    company: "TD Bank Group",
    period: "05/2019 - 04/2021",
    location: "Toronto, Canada",
    bullets: [
      "Automated banking processes across cards, wealth, estates, and operations.",
      "Owned solution quality, design completeness, and code effectiveness.",
      "Partnered with technical stakeholders on application provisioning requirements.",
    ],
  },
  {
    title: "Software, Machine Learning Engineer",
    company: "Fortuna.ai",
    period: "09/2018 - 05/2019",
    location: "Toronto, Canada",
    bullets: [
      "Built machine learning solutions and applied AI prototypes in a product environment.",
    ],
  },
];

export const education = {
  degree:
    "Masters of Engineering Innovation and Entrepreneurship - Data Science and Analytics",
  school: "Ryerson University",
  grade: "3.8/4",
  period: "06/2017 - 06/2019",
  focus: [
    "Machine Learning",
    "Deep Learning",
    "Advanced Data Visualization",
    "Big Data Management",
    "Reinforcement Learning",
  ],
};

export const skills = [
  "Python",
  "LLM Applications",
  "Power BI",
  "Databricks",
  "Azure",
  "Power Automate",
  "Tableau",
  "PySpark",
  "Pandas",
  "NumPy",
  "Streamlit",
  "Django",
  "TensorFlow",
  "Scikit-learn",
  "Docker",
  "JavaScript",
  "HTML/CSS",
  "Oracle",
  "Hadoop",
  "Blue Prism",
];
