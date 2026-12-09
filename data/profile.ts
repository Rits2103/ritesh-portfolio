/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH for the whole site.
 *  Edit text and links here; you never need to touch a component.
 *  The "Ask Ritesh" AI chat reads this same file, so it only knows what's here.
 *
 *  Rules for this file:
 *   - Only true facts: the resume PDF plus details Ritesh has added himself.
 *   - A URL set to null hides its button everywhere (no dead links).
 * ─────────────────────────────────────────────────────────────────────────────
 */
import type { Profile } from "./types";

export const profile: Profile = {
  name: "Ritesh Shevare",
  shortName: "Ritesh",
  initials: "RS",
  title: "AI Engineer (GenAI & Agentic AI) · Full Stack Developer",
  location: "Nashik, Maharashtra, India",
  summary:
    "Computer Engineer (B.E. 2025) who builds LLM-powered products end to end, from prompt design and AI evaluation logic to React.js front ends and Node.js REST APIs.",

  seo: {
    title: "Ritesh Shevare | AI Engineer (GenAI & Agentic AI)",
    description:
      "Ritesh Shevare builds LLM-powered products end to end: prompt design, AI evaluation pipelines, React.js front ends and Node.js APIs. Creator of SmartPrep AI and co-founder of YES EAT, Nashik.",
  },

  links: {
    github: "https://github.com/Rits2103",
    linkedin: "https://linkedin.com/in/ritesh-shevare-4b1595267",
    email: "riteshshevare@gmail.com",
    resume: "/Ritesh_Shevare_Resume.pdf",
  },

  hero: {
    greeting: "hello, I'm",
    roles: ["AI Engineer", "Full Stack Developer", "Startup Co-Founder"],
    valueProp:
      "I build LLM-powered products end to end: the prompts, the evaluation logic, and the React and Node.js app that ships them.",
    availability: "Open to AI Engineer roles",
    photo: { src: "/images/ritesh.jpg", alt: "Portrait of Ritesh Shevare" },
  },

  recruiter: {
    heading: "Ritesh in 30 seconds",
    pitch:
      "Computer Engineer (B.E. 2025) who builds GenAI products end to end, with full-stack fundamentals and the execution habits of someone who has co-founded and run a startup.",
    topSkills: [
      "LLM APIs (OpenAI, Gemini, Claude)",
      "Prompt Engineering",
      "Structured Outputs",
      "RAG & Vector DBs",
      "LangChain · LangGraph · MCP",
      "React.js · Node.js · MySQL",
    ],
    flagship:
      "SmartPrep AI: a GenAI interview-prep platform that generates role-specific questions and scores answers on correctness, clarity and depth.",
    lookingFor: "AI Engineer (Generative AI) and AI/ML Engineer (GenAI & Agentic AI) roles.",
  },

  about: {
    heading: "From the production floor to production LLMs",
    paragraphs: [
      "I started my career as an engineer at Gabriel India in Bengaluru, supporting production teams on process improvements and on quality and safety standards in a manufacturing environment.",
      "Next came a B.E. in Computer Engineering at K.K. Wagh Institute in Nashik (2022–2025). I also interned on the front end and UI/UX of an industrial B2B marketplace, and built a turf booking app in React.js.",
      "Today I focus on Generative AI. I built SmartPrep AI, an interview-prep platform where engineered prompts, structured JSON outputs and an evaluation pipeline do the heavy lifting. Before that, I co-founded YES EAT, a cloud kitchen and tiffin service in Nashik, where I led operations, marketing, customer acquisition and vendor management until August 2026.",
    ],
    path: [
      {
        id: "manufacturing",
        label: "Manufacturing engineer",
        where: "Gabriel India Ltd · Bengaluru",
        period: "2021 – 2022",
        note: "Process improvements, quality and safety standards, cross-functional production teams.",
        icon: "gear",
      },
      {
        id: "developer",
        label: "Developer",
        where: "B.E. Computer Engineering · K.K. Wagh, Nashik",
        period: "2022 – 2025",
        note: "Front-end & UI/UX internship on an industrial B2B marketplace; Turf Booking app in React.js.",
        icon: "code",
      },
      {
        id: "founder",
        label: "Startup co-founder",
        where: "YES EAT · Nashik",
        period: "2026 – Aug 2026",
        note: "Ran a cloud kitchen and tiffin service: operations, marketing, customers and vendors.",
        icon: "bowl",
      },
      {
        id: "ai",
        label: "AI engineer",
        where: "SmartPrep AI",
        period: null,
        note: "LLM prompt design, structured outputs and an answer-evaluation pipeline, end to end.",
        icon: "spark",
      },
    ],
  },

  skills: {
    heading: "What I work with",
    intro: "Pick a project to see which skills it used.",
    groups: [
      {
        id: "genai",
        title: "Generative AI",
        blurb: "Getting reliable, structured behaviour out of LLMs.",
        skills: [
          "LLMs",
          "LLM APIs (OpenAI, Gemini, Claude)",
          "Prompt Engineering",
          "Structured Outputs",
          "RAG",
          "Vector DBs",
        ],
      },
      {
        id: "agentic",
        title: "Agentic AI",
        blurb: "Letting models take steps and call tools.",
        skills: ["AI Agents", "Tool / Function Calling", "Multi-step Agent Workflows", "LangChain", "LangGraph", "MCP Servers"],
      },
      {
        id: "fullstack",
        title: "Full Stack",
        blurb: "The product around the model.",
        skills: [
          "React.js",
          "HTML5",
          "CSS3",
          "Responsive Web Design",
          "State Management",
          "Node.js",
          "FastAPI",
          "REST APIs",
          "API Integration",
          "MySQL",
          "Testing",
        ],
      },
      {
        id: "backend",
        title: "Backend & System Design",
        blurb: "Making it secure, fast and able to scale.",
        skills: [
          "Authentication",
          "Authorization",
          "Rate Limiting",
          "Caching",
          "Redis",
          "Database Indexing",
          "Queues",
          "Background Jobs",
          "WebSockets",
          "Microservices",
          "System Design",
          "Load Balancing",
          "Scaling",
        ],
      },
      {
        id: "devops",
        title: "DevOps & Cloud",
        blurb: "Shipping it and keeping it healthy.",
        skills: ["Docker", "Kubernetes", "CI/CD Pipelines", "Monitoring"],
      },
      {
        id: "tools",
        title: "Tools",
        blurb: "Design, versioning and testing.",
        skills: ["Figma", "Git/GitHub", "Postman", "VS Code", "Jupyter"],
      },
    ],
    languages: ["Python", "JavaScript", "C++", "SQL"],
    other: ["Video editing: Premiere Pro, CapCut, Canva"],
    usedIn: {
      "SmartPrep AI": [
        "LLM APIs (OpenAI, Gemini, Claude)",
        "Prompt Engineering",
        "Structured Outputs",
        "React.js",
        "Node.js",
        "REST APIs",
      ],
      "Turf Booking App": ["React.js", "Responsive Web Design"],
    },
  },

  projectsSection: {
    heading: "Things I've built",
    intro: "One deep dive into how I build with LLMs, plus a front-end project.",
  },

  experienceSection: { heading: "Where I've worked" },

  flagship: {
    name: "SmartPrep AI",
    tagline: "AI-powered interview preparation platform",
    stack: ["React.js", "Node.js", "LLM APIs", "REST APIs", "Structured JSON outputs"],
    liveUrl: null, // ← add the live URL here later
    repoUrl: null, // ← add the GitHub repo URL here later
    problem:
      "Interview prep usually means generic question lists and no feedback on your answers. SmartPrep AI tackles both: questions built for a specific job role and skill set, and structured feedback on every answer.",
    approach: [
      "A full-stack GenAI platform that generates personalised interview questions from job role and skill inputs, using engineered LLM prompts.",
      "An AI evaluation pipeline that scores the user's answers and returns structured feedback on correctness, clarity and depth.",
      "Structured JSON outputs and iterative prompt tuning for consistent responses, served through REST APIs to a responsive React.js interface.",
    ],
    pipeline: [
      { title: "Role + skills in", detail: "The user provides a job role and the skills to practise." },
      { title: "Engineered prompts", detail: "Prompts turn those inputs into a precise, role-specific request to the LLM." },
      { title: "Structured JSON out", detail: "The model answers in a fixed JSON shape, so the app can rely on every field." },
      { title: "Answer evaluation", detail: "The user's answer is scored on correctness, clarity and depth, with structured feedback." },
      { title: "REST API → React UI", detail: "Node.js REST APIs serve results to a responsive React.js interface." },
      { title: "Iterative tuning", detail: "Prompts are refined over iterations to keep responses consistent." },
    ],
    diagram: {
      input: "Job role + skills",
      prompts: "Prompt templates",
      llm: "LLM API",
      json: "Structured JSON",
      scoring: "Scoring: correctness · clarity · depth",
      ui: "Node.js REST API → React.js UI",
      loop: "iterative prompt tuning",
    },
    scoringCriteria: ["Correctness", "Clarity", "Depth"],
    learned: [
      "Consistency comes from structure: fixed JSON outputs made LLM responses dependable enough to build a UI on.",
      "Prompts are code: iterative tuning is what turned one good response into consistently good responses.",
      "Evaluation is a product feature: scoring on clear criteria (correctness, clarity, depth) is what makes feedback useful.",
    ],
  },

  sampleDemo: {
    title: "Try a sample",
    description: "Enter a job role and get three sample interview questions, to show the question-generation idea.",
    caption: "A small standalone demo for this site. It is not the SmartPrep AI app.",
    placeholder: "e.g. Frontend Developer",
  },

  projects: [
    {
      name: "Turf Booking App",
      tagline: "Front-end for a sports facility reservation platform",
      stack: ["React.js", "Responsive Web Design", "UI/UX"],
      points: [
        "Designed and developed a responsive front-end for a sports facility reservation platform using React.js.",
        "Focused on intuitive UI/UX and a seamless end-to-end booking flow.",
      ],
      liveUrl: null,
      repoUrl: null,
    },
  ],

  experience: [
    {
      role: "CEO & Co-Founder",
      org: "YES EAT",
      location: "Nashik",
      period: "2026 – Aug 2026",
      points: [
        "Founded and managed a cloud kitchen and tiffin service startup, delivering hundreds of customer orders across Nashik.",
        "Led end-to-end business operations, marketing, customer acquisition and vendor management.",
        "Built ownership, problem-solving and cross-functional execution skills by running a business independently.",
      ],
    },
    {
      role: "Front-End & UI/UX Intern",
      org: "Industrial B2B Marketplace Platform",
      location: null,
      period: "Dec 2024 – Jan 2025",
      points: [
        "Contributed to front-end development and UI/UX design for a web-based marketplace connecting industrial buyers and sellers.",
        "Collaborated with the team on functionality optimisation to improve usability and platform performance.",
      ],
    },
    {
      role: "Engineer",
      org: "Gabriel India Ltd",
      location: "Bengaluru",
      period: "Jun 2021 – Jul 2022",
      points: [
        "Supported cross-functional production teams, contributing to process improvements and adherence to quality and safety standards in a manufacturing environment.",
      ],
    },
  ],

  education: {
    degree: "B.E. in Computer Engineering",
    school: "K.K. Wagh Institute of Engineering Education and Research",
    location: "Nashik",
    period: "Aug 2022 – May 2025",
    score: "79%",
  },

  languages: [
    { name: "English", level: "Advanced" },
    { name: "Hindi", level: "Proficient" },
    { name: "Marathi", level: "Native" },
  ],

  chat: {
    heading: "Ask Ritesh",
    intro: "An AI assistant that answers questions about my skills, projects, startup and availability.",
    howItWorks:
      "It runs on a Next.js API route that calls an LLM with a system prompt generated from the same data file as this page. It only uses what's on this site, and it says \"I don't know\" rather than guess.",
    disclaimer: "Answers come only from my profile. For anything else,",
    emailCta: "email me.",
    greeting: "Hi! I can answer questions about Ritesh's skills, projects, startup and availability. Try one of these:",
    starters: ["What's his strongest project?", "Has he worked with agents?", "Why should we hire him?"],
    fallback:
      "Sorry, the assistant isn't available right now. You can reach Ritesh directly at riteshshevare@gmail.com.",
  },

  contact: {
    heading: "Let's build something.",
    intro: "Hiring for an AI engineering role, or building something with LLMs? I'd like to hear about it.",
    formspreeId: null, // ← paste your Formspree form ID here (e.g. "xyzabcd")
  },
};
