export type CareerMilestone = {
  year: string;
  title: string;
  story: string;
  highlights: string[];
  projects: string[];
  skills: string[];
  evidence: string[];
  status: "Completed" | "In progress" | "Future ambition";
};

export const careerMilestones: CareerMilestone[] = [
  {
    year: "2022",
    title: "The Beginning",
    story:
      "Started a B.Tech in Computer Science Engineering at Bennett University in September and began building a foundation in computer science.",
    highlights: [
      "Prepared for JEE Main and entrance examinations.",
      "Received a 10% scholarship.",
      "Started learning computer science fundamentals.",
    ],
    projects: [],
    skills: ["Computer science fundamentals", "Mathematics", "Computational thinking"],
    evidence: ["University and scholarship documentation"],
    status: "Completed",
  },
  {
    year: "2023",
    title: "Learning Programming",
    story:
      "Moved from fundamentals into programming, web development and hands-on projects while practising problem solving.",
    highlights: [
      "Practised 300+ DSA problems.",
      "Completed introductory technical courses.",
    ],
    projects: [
      "Tic-Tac-Toe",
      "Multiplayer Pong using Node.js, Express and Socket.IO",
      "Salon Management System using C++",
      "Task Master using React",
    ],
    skills: ["Python", "Java", "OOP", "HTML", "CSS", "JavaScript", "React", "Node.js", "Express", "MERN"],
    evidence: ["Project screenshots and repositories"],
    status: "Completed",
  },
  {
    year: "2024",
    title: "Projects, Competitions & First Internship",
    story:
      "Applied technical learning in competitions and projects, then gained first internship experience building a React website.",
    highlights: [
      "Won first prize at Ideathon 2.0 at Bennett University (April 18, 2024) with Team Symbiosis for a healthcare-related project.",
      "Worked on Brain Domain, an educational game-based solution for children with dyslexia and other learning needs.",
      "Brain Domain participated in Smart India Hackathon 2024 and HackFest Delhi NCR. A fourth-place result among 530 teams was reported; ranking context needs verification.",
      "Team 11th Battalion qualified for Round 1 of Innovative MAIT 5.0.",
      "Teachnook internship (June–August 2024): developed, implemented and deployed the Rhyno EV React frontend.",
    ],
    projects: ["Brain Domain", "Malware Analysis System", "Rhyno EV website"],
    skills: ["React", "Frontend development", "Project presentations", "Team collaboration"],
    evidence: ["Ideathon certificate and project photos", "Hackathon evidence and ranking context", "Teachnook internship documentation", "Rhyno EV screenshots and demonstration"],
    status: "Completed",
  },
  {
    year: "2025",
    title: "Professional Engineering Experience",
    story:
      "Joined Enalytechs Solutions LLP on September 10, 2025 and worked across full-stack development, browser automation and integrations.",
    highlights: [
      "Experience period: September 10, 2025 to March 10, 2026.",
      "Worked across frontend and backend functionality, debugging and the software development lifecycle.",
      "Used Selenium and Playwright for browser automation and web scraping.",
      "Worked with API integrations and automation pipelines.",
      "Presented the Malware Analysis System at Tech Arena 2025.",
    ],
    projects: ["Full-stack features", "Browser automation workflows", "API integrations"],
    skills: ["Frontend and backend development", "Selenium", "Playwright", "Web scraping", "Debugging"],
    evidence: ["Internship documentation and approved project demonstrations"],
    status: "Completed",
  },
  {
    year: "2026",
    title: "Product Management & AI Exploration",
    story:
      "Joined BWays Techno Solution as an Associate Product Trainee and progressed to Associate Product Manager after approximately four months.",
    highlights: [
      "Contributed across product planning, feature development, roadmaps and engineering collaboration.",
      "Worked with customer research, API integrations, AI and automation initiatives, SEO and growth, go-to-market, launches and product demonstrations.",
      "Started an online MBA at Golden Gate University through upGrad on September 1, 2026; expected completion October 2027.",
    ],
    projects: [
      "BWays team products: DropProof TMS, Clientalio, Labelium and SpeedPilot",
      "Personal AI explorations: ModelNest and ThreatAtlas AI",
    ],
    skills: ["Product planning", "Customer research", "Cross-functional collaboration", "Ollama", "LiteLLM", "RAG exploration"],
    evidence: ["Approved product screenshots and demonstrations", "MBA enrollment evidence", "Project repositories and demos"],
    status: "In progress",
  },
  {
    year: "2027+",
    title: "The Journey Is Still Being Written",
    story:
      "Building intelligent products. Exploring new possibilities. Working towards leading technology and AI teams internationally.",
    highlights: [
      "Long-term ambition: become an AI Product Manager.",
      "Build intelligent technology products and lead cross-functional AI and engineering teams.",
      "Work internationally and eventually lead technology and AI product organisations.",
    ],
    projects: [],
    skills: ["Product leadership", "AI product strategy", "Cross-functional leadership"],
    evidence: ["Future ambition — not a claim of completed experience"],
    status: "Future ambition",
  },
];
