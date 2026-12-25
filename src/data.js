// All site content lives here. Edit freely.
// Links: leave a value as "" to hide it from the site.
export const profile = {
  name: "Shokri Samara",
  firstName: "Shokri",
  photo: "/shokri-samara.webp",
  title: "Full Stack & AI Developer",
  stack: "React & Node.js · AI agents",
  location: "Amman, Jordan",
  tagline:
    "I build complete web apps from the database schema to the last pixel, and AI agents and speech models (TTS & ASR).",
  bio: [
    "I'm a full stack developer. I build modern applications with React on the front and Node.js on the back. I care about clean, readable code and interfaces that feel obvious to use.",
    "My projects cover the whole path: designing the data model, writing secure REST APIs with authentication and validation, and shipping responsive React interfaces that talk to them.",
    "Beyond the web, I'm building AI agents and working on speech AI: text-to-speech (TTS) and speech recognition (ASR). My biggest project here is fine-tuning XTTS-v2 to speak Saudi Arabic, from building the dataset to training and evaluation.",
  ],
  links: {
    github: "https://github.com/Shokri2",
    linkedin: "https://www.linkedin.com/in/shokri-samara",
    email: "shokrisamara@gmail.com",
    cv: "/Shokri-Samara-CV.pdf",
  },
};
export const featuredProjects = [
  {
    slug: "al-hasad-gate",
    name: "AL-HASAD GATE",
    kind: "Full-stack platform",
    summary:
      "A smart-agriculture platform that connects farmers with specialist agronomists: farmers follow a crop guide and request consultations, agronomists answer them, and admins manage the whole platform.",
    features: [
      "Three roles: Farmer, Agronomist and Admin",
      "Consultation workflow with photo uploads and reviews",
      "Crop guide with growing requirements and stages",
      "JWT auth with refresh tokens, CSRF protection and rate limiting",
      "PostgreSQL schema with migrations, and 20 API tests on every push",
    ],
    frontend: ["React", "Vite", "Material UI", "React Router", "React Hook Form", "Axios"],
    backend: ["Node.js", "Express", "PostgreSQL", "JWT", "bcrypt", "Joi", "Helmet", "Multer"],
    repo: "https://github.com/Shokri2/final-project-full-stack",
    demo: "https://al-hasad-gate.onrender.com",
  },
  {
    slug: "clinic",
    name: "Clinic Management System",
    kind: "Full-stack platform",
    summary:
      "A clinic platform with separate experiences for admins, doctors and patients — booking, scheduling and service management behind JWT-protected routes.",
    features: [
      "Role-based access for Admin, Doctor and Patient",
      "Appointment booking flow",
      "Doctor shifts and schedules",
      "Service management for admins",
      "No double bookings, checked by 22 API tests on every push",
    ],
    frontend: ["React", "Vite", "Material UI", "React Router", "Axios", "Swiper"],
    backend: ["Node.js", "Express", "MongoDB", "Mongoose", "JWT", "bcrypt"],
    repo: "https://github.com/Shokri2/Backend2026-Clinic",
    demo: "https://shokri-clinic.onrender.com",
  },
  {
    slug: "restaurant",
    name: "Restaurant Web App",
    kind: "React application",
    summary:
      "A restaurant experience for guests and staff: browse the menu, build a cart, reserve a table — and an admin dashboard to manage it all.",
    features: [
      "Menu browsing with item details",
      "Cart state via React Context",
      "Table reservations",
      "Login, register and user dashboard",
      "Admin dashboard to manage the menu",
    ],
    frontend: ["React", "Vite", "Material UI", "React Router", "Context API", "React Hot Toast"],
    backend: [],
    repo: "https://github.com/Shokri2/React26-resturant-project",
    demo: "https://shokri-restaurant.onrender.com",
  },
  {
    slug: "sada-xtts",
    name: "SADA XTTS",
    kind: "Speech AI · Saudi Arabic TTS",
    summary:
      "Fine-tuning Coqui XTTS-v2 to speak Saudi Arabic, trained on about 115 hours of speech from the SADA dataset. Includes the full data pipeline, training runs, automatic evaluation and a demo app.",
    features: [
      "Data pipeline: 253K segments (437 h) filtered down to 115.5 h of clean 16 kHz audio",
      "80/10/10 train/val/test split by source file to avoid leakage",
      "GPT-stage fine-tuning of XTTS-v2, best checkpoint at step 392K",
      "Automatic evaluation with Whisper-large-v3: the original model still makes fewer word errors (29% against 53%)",
      "Demo app: FastAPI server with a React UI, plus a Gradio app",
    ],
    ai: ["XTTS-v2", "Coqui TTS", "Whisper-large-v3"],
    frontend: ["React"],
    backend: ["Python", "FastAPI", "Gradio"],
    repo: "https://github.com/Shokri2/sada-xtts",
    private: true,
  },
  {
    slug: "flex-gym",
    name: "Flex Gem",
    kind: "Gym website",
    summary:
      "A multi-page gym website: training programs for every muscle group with exercise videos, plus membership plans and member registration.",
    features: [
      "Training programs per muscle group: chest, back, shoulders, arms, legs, abs and cardio",
      "Exercise videos on each program page",
      "Membership plans page",
      "Registration form with JavaScript",
      "Gym overview page",
    ],
    frontend: ["HTML", "CSS", "JavaScript"],
    backend: [],
    repo: "https://github.com/Shokri2/Flex-Gem-Sdk",
    demo: "https://shokri2.github.io/Flex-Gem-Sdk/",
  },
];
export const earlyWork = [
  {
    name: "AURRA Perfume",
    summary: "Perfume store website with product pages, services and contact.",
    tech: ["HTML", "CSS"],
    repo: "https://github.com/Shokri2/AURRA-PERFUME-SDK",
    demo: "https://shokri2.github.io/AURRA-PERFUME-SDK/",
  },
];
export const skills = [
  {
    group: "Frontend",
    items: [
      "React",
      "JavaScript",
      "HTML",
      "CSS",
      "Material UI",
      "React Router",
      "Context API",
      "Vite",
    ],
  },
  {
    group: "Backend",
    items: [
      "Node.js",
      "Express",
      "Python",
      "FastAPI",
      "Gradio",
      "REST APIs",
      "JWT auth",
      "bcrypt",
      "Joi validation",
      "Helmet",
      "Rate limiting",
      "Multer",
    ],
  },
  { group: "Databases", items: ["PostgreSQL", "MongoDB", "Mongoose", "Migrations"] },
  { group: "Tools", items: ["Git", "GitHub", "GitHub Actions", "Render", "Vercel"] },
  {
    group: "AI",
    items: [
      "AI agents",
      "Text-to-speech (TTS)",
      "Speech recognition (ASR)",
      "XTTS-v2 fine-tuning",
      "Coqui TTS",
      "Whisper",
      "Speech datasets",
      "WER/CER evaluation",
    ],
  },
];
