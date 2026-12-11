import type { PortfolioData } from "@/types/portfolio";

/**
 * Single source of truth for all portfolio content.
 * Search for "EDIT:" to find fields you may want to update later.
 */
export const portfolio: PortfolioData = {
  seo: {
    siteTitle: "Sanjay Sathyarapu — Full Stack Software Engineer",
    siteDescription:
      "Full Stack Software Engineer with 4+ years building production systems at Goldman Sachs, Tech Mahindra, and Hexaware. Spring Boot, AWS, Kubernetes, and LangChain RAG pipelines.",
    siteUrl: "https://portfolio-sanjaysathyarapu.vercel.app",
  },

  nav: [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    name: "Sanjay Sathyarapu",
    title: "Full Stack Developer",
    roles: [
      "Full Stack Developer",
      "Software Engineer",
      "AI Engineer",
      "Backend Engineer",
    ],
    pitch:
      "I build software that works in the real world — backend systems, cloud infrastructure, and lately AI that helps people find what they need faster. I care about writing clear code and shipping things that are actually useful.",
    availability: "Open to new opportunities",
    social: [
      { label: "GitHub", href: "https://github.com/sanjaysathyarapu" },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/sanjay-sathyarapu/",
      },
    ],
  },

  about: {
    bio: "Full Stack Software Engineer with 4+ years of experience building and shipping production systems at Goldman Sachs, Tech Mahindra, and Hexaware. I work mostly with Spring Boot, AWS, and Kubernetes to build microservices that handle production traffic. Recently I've been diving into LangChain and RAG pipelines to help traders search through market data. Based in California, I care about clean code, system performance, and building stuff people want to use.",
    stats: [
      { label: "Years experience", value: "4+" },
      { label: "Companies", value: "3" },
      { label: "Full-stack + AI systems", value: "RAG · LLM · Cloud" },
    ],
  },

  projects: [
    {
      title: "Callwise",
      description:
        "Multi-tenant AI support assistant trained on each business's own documents. Uses RAG over Postgres with pgvector to ground answers, streams chat responses in real time, and lets customers talk to it by voice in the browser or by calling a Twilio phone line.",
      techStack: [
        "Next.js",
        "TypeScript",
        "PostgreSQL",
        "pgvector",
        "Auth.js",
        "Vercel AI SDK",
        "Twilio",
      ],
      liveUrl: "https://callwise-three.vercel.app/demo",
      codeUrl: "https://github.com/sanjaysathyarapu/callwise",
    },
    {
      title: "ClearCall",
      description:
        "AI-powered voice complaint system with speech-to-text transcription and automated response generation. Built a full-stack platform with JWT authentication, AWS S3 file storage, and a responsive React dashboard for processing customer voice submissions.",
      techStack: [
        "React",
        "TypeScript",
        "Flask",
        "MySQL",
        "AWS S3",
        "OpenAI",
        "Tailwind CSS",
      ],
      codeUrl: "https://github.com/RavirajWadnerkar/ClearCall",
    },
  ],

  skills: [
    {
      category: "Languages",
      skills: [
        "JavaScript",
        "TypeScript",
        "Java (8–21)",
        "Python",
        "Go",
        "SQL",
        "PL/SQL",
      ],
    },
    {
      category: "Frontend",
      skills: [
        "React",
        "Next.js 15",
        "Angular",
        "Vue.js",
        "Tailwind CSS",
        "Vercel AI SDK",
        "tRPC",
      ],
    },
    {
      category: "Backend",
      skills: [
        "Spring Boot",
        "Spring Cloud",
        "Node.js",
        "Express",
        "FastAPI",
        "REST APIs",
        "GraphQL",
        "CQRS",
      ],
    },
    {
      category: "Databases",
      skills: [
        "PostgreSQL",
        "MySQL",
        "Oracle",
        "MongoDB",
        "Redis",
        "Snowflake",
      ],
    },
    {
      category: "Cloud / DevOps",
      skills: [
        "AWS (EC2, S3, Lambda, EKS)",
        "Azure AKS",
        "Docker",
        "Kubernetes",
        "Terraform",
        "Istio",
        "ArgoCD",
        "GitHub Actions",
        "Jenkins",
      ],
    },
  ],

  experience: [
    {
      title: "Full Stack Developer",
      company: "Goldman Sachs",
      location: "USA",
      dates: "Aug 2025 — Present",
    },
    {
      title: "Software Engineer",
      company: "Tech Mahindra",
      location: "India",
      dates: "Jan 2021 — Jul 2023",
    },
    {
      title: "Software Engineer",
      company: "Hexaware Technologies",
      location: "India",
      dates: "Jan 2019 — Dec 2019",
    },
  ],

  education: [
    {
      degree: "Master of Science in Software Engineering",
      school: "San Jose State University",
      location: "San Jose, CA",
      dates: "May 2025",
    },
  ],

  contact: {
    email: "sanjaysathyarapusjsu@gmail.com",
    heading: "Always happy to connect",
    subheading: "Drop me a line — I reply quickly",
    social: [
      { label: "GitHub", href: "https://github.com/sanjaysathyarapu" },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/sanjay-sathyarapu/",
      },
    ],
    footerText: "© {year} Sanjay Sathyarapu. Built with Next.js.",
  },
};
