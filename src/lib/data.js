import React from 'react';
import { Code2, Server, Database, Terminal } from 'lucide-react';

export const FEATURED_PROJECTS = [
  {
    id: 1,
    title: "QR LOCATION",
    brand: "Self-Initiative",
    description: `QL Location is a QR-powered location sharing platform designed to simplify location sharing and accessibility. It enables users to securely create and share location-based QR codes, manage their links through an intuitive interface, and provide quick access to shared locations through QR scanning.`,
    tags: ["React", "TypeScript", "Node.js", "Express.js", "Prisma", "MySQL", "JWT Authentication", "QR Code", "REST API", "Tailwind CSS"
    ], imageUrl: "/assets/images/projet_images/qr location/QR image 1.png",
    images: [
      "/assets/images/projet_images/qr location/QR image 1.png",
      "/assets/images/projet_images/qr location/QR image 2.png",
      "/assets/images/projet_images/qr location/QR image 3.png",
      "/assets/images/projet_images/qr location/QR image 4.png",
      "/assets/images/projet_images/qr location/QR image 5.png"
    ],
    link: "https://qr-location-0aqr.onrender.com/",
  },
  {
    id: 2,
    title: "CONTACT MANAGEMENT SYSTEM",
    brand: "self-initiative",
    description: `A comprehensive contact management system designed to streamline the organization and retrieval of personal and professional contacts. It features a user-friendly interface for adding, editing, and categorizing contacts, along with advanced search and filtering capabilities. The system ensures secure storage of contact information and provides seamless integration with email and social media platforms for efficient communication.`,
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Mongoose", "Tailwind CSS", "REST API", "Vite"], imageUrl: "/assets/images/projet_images/dlb.png",
    images: [
      "/assets/images/projet_images/contact manager/contack mng 1.png",
      "/assets/images/projet_images/contact manager/contack mng 2.png",
      "/assets/images/projet_images/contact manager/contack mng 3.png",
      "/assets/images/projet_images/contact manager/contack mng 4.png",
      "/assets/images/projet_images/contact manager/contack mng 5.png",
    ],
    link: "https://contact-manager-it9b.onrender.com/",
  },
  {
    id: 3,
    title: "SOCIAL CONNECTION",
    brand: "Self-initiative",
    description: `A modern full-stack social and creator networking platform built as a unified digital community hub. It features secure JWT-based authentication, personalized home feeds, creator discovery, connection management, real-time notifications, direct messaging, WebRTC voice and video calls, customizable user profiles, and privacy-focused data protection with Supabase PostgreSQL and Row Level Security.`,
    tags: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "JWT Auth", "RLS", "WebRTC", "Supabase Storage"],
    imageUrl: "assets/images/projet_images/social connection/social connection 1.png",
    images: [
      "assets/images/projet_images/social connection/social connection 1.png",
      "assets/images/projet_images/social connection/social connection 2.png",
      "assets/images/projet_images/social connection/social connection 3.png",
      "assets/images/projet_images/social connection/social connection 4.png",
      "assets/images/projet_images/social connection/social connection 5.png"

    ],
    link: "https://social-connection-delta.vercel.app/",
  }
];

export const ARCHIVE_PROJECTS = [
  {
    id: 1,
    title: "AI SPEECH THERAPY ASSISTANT",
    description: `An AI-powered speech therapy platform using the Wav2Vec2 algorithm to analyze speech patterns and support pronunciation assessment. Built with Python and FastAPI for intelligent backend processing and React with Tailwind CSS for an interactive and accessible user interface.`,
    tags: ["Python", "FastAPI", "Wav2Vec2", "React", "JavaScript", "Tailwind CSS", "AI/ML"],
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8Xkqbh0GAyghJ3XWzRch3lqNv6stMYUhL-26b52rY-A&s=10",
    link: "https://speech-assistant.onrender.com/",
  },
  {
    id: 2,
    title: "SMART HIRE ATS",
    description: `An AI-powered Applicant Tracking System built with FastAPI, React, TypeScript, and Tailwind CSS. It streamlines recruitment workflows with candidate management, job tracking, resume processing, and intelligent hiring operations through a modern and scalable architecture.`,
    tags: ["FastAPI", "React", "TypeScript", "Tailwind CSS", "Python", "AI"],
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ63EQvLaalnnmPq4LZcSluCrE3GjNPc6tJA91nmmdXcw&s",
    link: "https://github.com/harish12here/SmartHire-ATS",
  },
  {
    id: 3,
    title: "GAMEFLIX",
    description: `A full-stack gaming platform developed using the MERN stack, featuring a modern interface for discovering and exploring games. It combines React, Node.js, Express, and MongoDB to deliver a responsive and scalable gaming experience.`,
    tags: ["MongoDB", "Express.js", "React", "Node.js", "MERN Stack", "JavaScript"],
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQw4FL3Fajl_ZCxvXR_uIu176ZytWjIUQPRpo8suUKyQA&s=10",
    link: "https://gameflix-h8z2.onrender.com/",
  },
  {
    id: 4,
    title: "YOLO OBJECT DETECTION",
    description: `A real-time computer vision application built with Python and the YOLO algorithm for detecting and identifying objects from images and video streams. The system provides fast and accurate object detection with practical AI-powered visual recognition capabilities.`,
    tags: ["Python", "YOLO", "OpenCV", "Computer Vision", "Deep Learning", "AI/ML"],
    imageUrl: "https://i.ytimg.com/vi/J__DmmGBcdU/hqdefault.jpg",
    link: "https://github.com/harish12here/object-detection",
  },
  {
    id: 5,
    title: "WEBHOOK DELIVERY ENGINE",
    description: `A reliable webhook delivery engine built with Node.js to handle, process, and deliver webhook events efficiently. It focuses on scalable event processing, delivery management, retry handling, and reliable communication between distributed applications.`,
    tags: ["Node.js", "Express.js", "JavaScript", "Webhooks", "REST API", "Backend"],
    imageUrl: " https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHJbGQTrbnWyfNW6NBSmWTh6bkL1Hf2JXXrjAUX3FhEA&s=10",
    link: "https://github.com/harish12here/Webhook-Delivery-Engine",
  }
];

export const EXPERIENCES = [
  {
    id: 1,
    role: 'Full Stack (MERN) Developer',
    company: 'Wysbryx Technologies',
    shortName: 'Wysbryx',
    date: 'Oct 27, 2025 - Present',
    asciiLogo: `
  ___   _   ___ ___ 
 | _ \\ /_\\ / __| __|
 |  _/ _ \\ (__| _| 
 |_| /_/ \\_\\___|___|
    `,
    details: [
      'Specialized in the MERN stack to build scalable web solutions.',
      'Architected robust backend services using Node.js and Express.',
      'Managed complex data relationships in MongoDB and crafted dynamic UIs with React.',
      'Skills: MERN Stack, Backend Architecture.'
    ],
    position: [-2.5, 1, 1]
  },
];

export const allMarqueeLogos = [
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg", name: "HTML5" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg", name: "CSS3" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg", name: "JavaScript" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg", name: "TypeScript" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg", name: "React" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original-wordmark.svg", name: "Next.js", invert: true },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg", name: "Tailwind" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg", name: "Node.js" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original-wordmark.svg", name: "Express", invert: true },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg", name: "MongoDB" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg", name: "PostgreSQL" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg", name: "MySQL" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg", name: "Supabase" },
  { src: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/cloudinary.svg", name: "Cloudinary" },
  { src: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/jsonwebtokens.svg", name: "JWT", invert: true },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg", name: "Git" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg", name: "GitHub", invert: true },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/gitlab/gitlab-original.svg", name: "GitLab" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg", name: "Postman" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg", name: "VS Code" },
  { src: "https://caprover.com/img/logo.png", name: "CapRover" },
  { src: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/openai.svg", name: "ChatGPT", invert: true },
  { src: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/googlegemini.svg", name: "Gemini", invert: true },
  { src: "/assets/images/projet_images/antigravity.svg", name: "Antigravity" },
  { name: "Stitch", textOnly: true },
];

export const skillCategories = [
  {
    name: "frontend.js",
    icon: <Code2 className="w-4 h-4 text-sky-400" />,
    logos: [
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original-wordmark.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg"
    ],
    code: `export const frontend: TechStack = {
  description: "Building responsive, animated, and pixel-perfect user interfaces.",
  skills: [
    "HTML5",
    "CSS3",
    "JavaScript",
    "TypeScript",
    "React.js",
    "Next.js",
    "Tailwind CSS"
  ]
};`
  },
  {
    name: "backend.js",
    icon: <Server className="w-4 h-4 text-green-400" />,
    logos: [
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original-wordmark.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg",
      "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/fastapi.svg",
      "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/jsonwebtokens.svg",
      "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/auth0.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/google/google-original.svg",
      "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/cloudinary.svg"
    ],
    code: `export const backend: TechStack = {
  description: "Developing robust APIs, routing, databases, and secure authentication.",
  skills: [
    "Node.js",
    "Express.js",
    "MongoDB",
    "PostgreSQL",
    "MySQL",
    "SupabaseDB",
    "REST API",
    "JWT",
    "bcrypt",
    "Google OAuth 2.0",
    "Cloudinary"
  ]
};`
  },
  {
    name: "tools.js",
    icon: <Database className="w-4 h-4 text-orange-400" />,
    logos: [
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/gitlab/gitlab-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg",
      "https://caprover.com/img/logo.png"
    ],
    code: `export const tools: TechStack = {
  description: "Managing version control, environments, and developer workflows.",
  skills: [
    "Git",
    "GitHub",
    "GitLab",
    "Postman",
    "VS Code",
    "CapRover"
  ]
};`
  },
  {
    name: "ai.js",
    icon: <Terminal className="w-4 h-4 text-pink-400" />,
    logos: [
      "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/openai.svg",
      "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/googlegemini.svg",
      "/assets/images/projet_images/antigravity.svg"
    ],
    code: `export const ai: TechStack = {
  description: "Leveraging advanced AI tools and agentic coding frameworks.",
  skills: [
    "ChatGPT",
    "Gemini",
    "Antigravity",
    "Stitch"
  ]
};`
  }
];
