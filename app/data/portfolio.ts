export const siteConfig = {
  name: "Noel Negron",
  title: "Online Infra Software Engineer",
  company: "LinkedIn",
  email: "noelnegron03@gmail.com",
  location: "San Francisco Bay Area",
  bio: "Software engineer passionate about building scalable systems and delightful user experiences. Currently crafting products that connect professionals worldwide at LinkedIn.",
  profileImage: "/34484208_Unknown.JPG",
  profileImageAlt: "Noel Negron",
  social: {
    linkedin: "https://www.linkedin.com/in/noel-negron-26",
    github: "https://github.com/bxnoel",
    email: "mailto:noel.negron@example.com",
  },
};

export const experience = [
  {
    id: "linkedin",
    role: "Online Infrastructure Software Engineer",
    company: "LinkedIn",
    location: "Sunnyvale, CA",
    period: "2026 — Present",
    description:
      "Building and maintaining backend services and infrastructure that power LinkedIn's core platform, serving millions of members globally.",
    highlights: [
      "Developed high-throughput microservices handling real-time data pipelines",
      "Collaborated cross-functionally with product and design teams on member-facing features",
      "Improved system reliability and performance through observability and optimization",
    ],
    current: true,
  },
  {
    id: "linkedin-intern",
    role: "Software Engineering Intern",
    company: "LinkedIn",
    location: "Sunnyvale, CA",
    period: "Summer 2025",
    description:
      "Interned on the infrastructure team, contributing to tools and services that support LinkedIn's engineering organization.",
    highlights: [
      "Shipped a developer tooling feature adopted by multiple engineering teams",
      "Participated in code reviews and agile development practices",
      "Presented project outcomes to senior engineering leadership",
    ],
    current: false,
  },
  {
    id: "previous-intern",
    role: "Software Engineering Intern",
    company: "Microsoft",
    location: "Redmond, WA",
    period: "Summer 2024",
    description:
      "Built full-stack features for a consumer-facing web application, working closely with a mentor on production code.",
    highlights: [
      "Implemented REST API endpoints and React frontend components",
      "Wrote unit and integration tests to maintain code quality",
      "Gained experience with CI/CD pipelines and cloud deployment",
    ],
    current: false,
  },
];

export const education = [
  {
    id: "university",
    degree: "B.S. Computer Science",
    school: "Columbia Uniersity",
    location: "NY, New York",
    period: "2022 — 2026",
    highlights: [
      "Relevant coursework: Data Structures, Algorithms, Distributed Systems, Machine Learning",
      "Teaching Assistant for Introduction to Programming",
      "Member, Computer Science Club",
    ],
  },
];

export const projects = [
  {
    id: "distributed-cache",
    title: "Distributed Cache System",
    description:
      "A high-performance, in-memory caching layer with consistent hashing and replication for horizontally scaled applications.",
    tags: ["Go", "Redis", "gRPC", "Docker"],
    link: "https://github.com/noelnegron",
    featured: true,
  },
  {
    id: "task-manager",
    title: "Collaborative Task Manager",
    description:
      "Real-time project management app with live updates, drag-and-drop boards, and team collaboration features.",
    tags: ["TypeScript", "Next.js", "PostgreSQL", "WebSockets"],
    link: "https://github.com/noelnegron",
    featured: true,
  },
  {
    id: "ml-classifier",
    title: "Image Classification API",
    description:
      "RESTful API serving a trained neural network for image classification, with batch processing and model versioning.",
    tags: ["Python", "FastAPI", "PyTorch", "AWS"],
    link: "https://github.com/noelnegron",
    featured: true,
  },
  {
    id: "portfolio",
    title: "Personal Portfolio",
    description:
      "This website — a modern, responsive portfolio built with Next.js and Tailwind CSS showcasing my work and experience.",
    tags: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    link: "https://github.com/noelnegron/noelnegron-portfolio",
    featured: false,
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
