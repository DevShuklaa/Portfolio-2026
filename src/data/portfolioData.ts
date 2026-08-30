export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  featured?: boolean;
  accent: string;
  hangingAngle?: number; // degree for subtle physical tilt
}

export interface TechItem {
  name: string;
  category: 'Language' | 'Frontend' | 'Backend & DB' | 'Tools & Design';
  iconName?: string;
  highlight?: boolean;
  rotation?: string; // e.g. "-2deg", "3deg" for sticker look
}

export interface JourneyMilestone {
  year: string;
  title: string;
  description: string;
  badge?: string;
}

export interface WhatIDoItem {
  number: string;
  title: string;
  summary: string;
  details: string;
  accent: string;
}

export const portfolioData = {
  personalInfo: {
    name: "Devesh Shukla",
    brandName: "DEV",
    tagline: "Coder by passion. Gamer by hobby. Problem solver by nature.",
    subTagline: "I build things, solve problems, and occasionally rage at games.",
    email: "shukladevesh10@gmail.com",
    phone: "+91 8840330995",
    location: "India",
    resumeUrl: "#resume",
    socials: {
      github: "https://github.com/DevShuklaa",
      linkedin: "https://www.linkedin.com/in/devesh-shukla-51804732b",
      email: "mailto:shukladevesh10@gmail.com",
      phone: "tel:+918840330995",
    }
  },

  navLinks: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ],

  about: {
    title: "ABOUT ME",
    subtitle: "A peek inside my sketchbook and mind",
    intro: "Hello, I'm Devesh Shukla.",
    statement: "I'm a developer who enjoys solving problems and turning ideas into things people can actually use.",
    interests: [
      { text: "AI Integration & Practical Applications", icon: "Brain" },
      { text: "Interactive Frontend & Chrome Extensions", icon: "Palette" },
      { text: "Full-Stack Platforms & Social Commerce", icon: "Layers" },
      { text: "Problem Solving & Algorithm Design", icon: "Sparkles" },
      { text: "Competitive Gaming & Game Design", icon: "Gamepad2" },
    ],
    note: "Crafting digital experiences with clean logic and thoughtful visuals."
  },

  whatIDo: [
    {
      number: "01",
      title: "BUILD",
      summary: "AI applications, web apps and useful digital tools.",
      details: "Translating complex ideas into high-performance, responsive, user-friendly software.",
      accent: "#ea6c28",
    },
    {
      number: "02",
      title: "SOLVE",
      summary: "Programming problems, developer bottlenecks and real-world needs.",
      details: "Creating helpful developer tools, extensions, and automated problem explanations.",
      accent: "#133e3e",
    },
    {
      number: "03",
      title: "DESIGN",
      summary: "Social-commerce and interactive interface ideas.",
      details: "Designing intuitive user flows, social feeds, stores, and micro-interactions.",
      accent: "#ea6c28",
    },
    {
      number: "04",
      title: "CREATE",
      summary: "Turning ideas into scalable, working projects.",
      details: "From AI integrations like Grok to full-stack MERN architectures and extensions.",
      accent: "#133e3e",
    },
  ] as WhatIDoItem[],

  projects: [
    {
      id: "project-01",
      number: "PROJECT 01",
      title: "🚀 SUAI",
      shortDescription: "AI-powered application designed to provide an intelligent and interactive user experience.",
      fullDescription: "Built with modern frontend technologies, Firebase, and Grok API integration. Focused on making AI interaction simple, fast, and practical.",
      technologies: ["React", "JavaScript", "Firebase", "Grok API", "REST APIs"],
      githubUrl: "https://github.com/DevShuklaa",
      liveUrl: "https://github.com/DevShuklaa",
      featured: true,
      accent: "#ea6c28",
      hangingAngle: -1.2,
    },
    {
      id: "project-02",
      number: "PROJECT 02",
      title: "💻 CodeHelp V2",
      shortDescription: "AI-powered Chrome extension built to assist developers with coding and interview preparation.",
      fullDescription: "Provides problem explanations, hints, debugging, test cases, and solution reviews. Supports platforms like LeetCode, HackerRank, and CodeChef.",
      technologies: ["JavaScript", "Chrome Extension API", "Groq API", "AI", "Shadow DOM"],
      githubUrl: "https://github.com/DevShuklaa",
      liveUrl: "https://github.com/DevShuklaa",
      featured: true,
      accent: "#ea6c28",
      hangingAngle: 1.4,
    },
    {
      id: "project-03",
      number: "PROJECT 03",
      title: "🛍️ PSquare",
      shortDescription: "Social-commerce platform where anyone can create a store and sell their products online.",
      fullDescription: "Combines e-commerce with social features like reels, posts, and product discovery. Designed to make shopping more interactive and community-driven.",
      technologies: ["React", "Node.js", "Express.js", "MongoDB", "REST APIs", "JWT", "Cloudinary"],
      githubUrl: "https://github.com/DevShuklaa",
      liveUrl: "https://github.com/DevShuklaa",
      featured: false,
      accent: "#ea6c28",
      hangingAngle: -1.6,
    },
  ] as ProjectItem[],

  technologies: [
    { name: "JavaScript", category: "Language", highlight: true, rotation: "-1.5deg" },
    { name: "React", category: "Frontend", highlight: true, rotation: "-3deg" },
    { name: "Node.js", category: "Backend & DB", highlight: true, rotation: "2deg" },
    { name: "Express.js", category: "Backend & DB", highlight: true, rotation: "-2deg" },
    { name: "MongoDB", category: "Backend & DB", highlight: true, rotation: "1.5deg" },
    { name: "Firebase", category: "Backend & DB", highlight: true, rotation: "-1deg" },
    { name: "Grok API / AI", category: "Tools & Design", highlight: true, rotation: "2.5deg" },
    { name: "Groq API", category: "Tools & Design", highlight: true, rotation: "-2deg" },
    { name: "Chrome API", category: "Tools & Design", highlight: true, rotation: "3deg" },
    { name: "Tailwind CSS", category: "Frontend", highlight: true, rotation: "-2deg" },
    { name: "Git & GitHub", category: "Tools & Design", highlight: true, rotation: "1deg" },
    { name: "REST APIs / JWT", category: "Backend & DB", highlight: false, rotation: "-2.5deg" },
  ] as TechItem[],

  journey: [
    {
      year: "2024",
      title: "Foundations & Web Development",
      description: "Started learning fundamental computer science, modern JavaScript, frontend frameworks, and core backend principles.",
      badge: "Core Foundations"
    },
    {
      year: "2025",
      title: "AI Integrations & Chrome Extensions",
      description: "Built CodeHelp V2 Chrome extension with Groq API, and developed SUAI using Firebase and Grok API for interactive intelligent workflows.",
      badge: "AI & Extensions"
    },
    {
      year: "2026",
      title: "Social Commerce & Scalable Systems",
      description: "Engineered PSquare social-commerce platform (MERN stack + Cloudinary + JWT), refining full-stack architecture and intuitive UI/UX.",
      badge: "Full-Stack & Ahead"
    },
  ] as JourneyMilestone[],

  contact: {
    heading: "LET'S TALK.",
    subheading: "Got a project idea, a coding challenge, or want to build something awesome together? Reach out!",
    characterPoseText: "Let's connect and build something awesome.",
    formFields: {
      namePlaceholder: "Your Name",
      emailPlaceholder: "Your Email Address",
      messagePlaceholder: "What would you like to build or discuss?",
      buttonText: "SEND MESSAGE →"
    }
  }
};
