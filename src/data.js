// All the text on the site is here.

export const links = {
  email: "shokrisamara@gmail.com",
  github: "https://github.com/Shokri2",
  linkedin: "https://www.linkedin.com/in/shokri-samara",
  cv: "/Shokri-Samara-CV.pdf",
};

export const projects = [
  {
    name: "AL-HASAD GATE",
    summary:
      "Farmers send a crop problem with photos, an admin assigns it to a specialist, and the agronomist answers inside the platform.",
    points: [
      "Every status change is checked and saved in one PostgreSQL transaction with a row lock",
      "Access tokens with refresh token rotation, plus role and ownership checks on the server",
      "20 API tests that run against a real database on every push",
    ],
    stack: "React, Node.js, Express, PostgreSQL",
    image: "/projects/al-hasad-gate.webp",
    alt: "A farmer's request in AL-HASAD GATE with the agronomist's answer",
    demo: "https://al-hasad-gate.onrender.com",
    code: "https://github.com/Shokri2/final-project-full-stack",
  },
  {
    name: "Clinic Management System",
    summary:
      "Patients book appointments, doctors follow their schedule and shifts, and admins run the clinic from one dashboard.",
    points: [
      "A doctor can't be booked twice at the same time, even by two requests at the same moment",
      "Patients can only read their own data",
      "22 API tests that run on every push",
    ],
    stack: "React, Node.js, Express, MongoDB",
    image: "/projects/clinic.webp",
    alt: "The home page of the clinic website",
    demo: "https://shokri-clinic.onrender.com",
    code: "https://github.com/Shokri2/Backend2026-Clinic",
  },
  {
    name: "TFC Stores",
    summary:
      "A live subscription platform where businesses open their own branded online store. Built and run by The Four Coders, the four-person team I work in.",
    stack: "Team project",
    image: "/projects/tfc-stores.webp",
    alt: "The TFC Stores home page in Arabic",
    demo: "https://store.tfs.ink",
  },
  {
    name: "Tashabok",
    summary:
      "The Four Coders' second live platform. It helps computer science and IoT students with their graduation projects.",
    stack: "Team project",
    image: "/projects/tashabok.webp",
    alt: "The Tashabok home page in Arabic",
    demo: "https://projects.tfs.ink",
  },
];

// Error rates in percent: lower is better
export const speechProjects = [
  {
    name: "Sawtak Trip",
    summary:
      "Say where you want to go in Arabic or English, and the app pins it on the map. It won 1st place at Hackathon Aqaba 2026.",
    result: "The team's Jordanian-dialect model cut the word errors in half.",
    bars: [
      { label: "Whisper", value: 59 },
      { label: "Our model", value: 29.5 },
    ],
    stack: "Speech recognition, OpenStreetMap",
  },
  {
    name: "SADA",
    summary:
      "Fine-tuning the XTTS-v2 voice model on 115 hours of Saudi Arabic speech, filtered from 437 hours. Made by a team of two during AI training at Deep Brain.",
    result:
      "Our version did not beat the original (median over 60 test sentences). We found that out because we built the evaluation and the comparison app too.",
    bars: [
      { label: "Original XTTS-v2", value: 29 },
      { label: "Our version", value: 53 },
    ],
    stack: "Python, PyTorch, Whisper, FastAPI, React",
  },
];

export const skills = [
  ["Frontend", "React, JavaScript, HTML, CSS, Material UI, React Router, Vite"],
  ["Backend", "Node.js, Express, REST APIs, JWT, FastAPI"],
  ["Databases", "PostgreSQL, MongoDB, MySQL"],
  ["AI", "Python, PyTorch, fine-tuning, Whisper"],
  ["Tools", "Git, GitHub Actions, Postman"],
];

export const background = [
  ["Studying", "B.Sc. Computer Science and IoT, Al-Balqa Applied University, graduating in 2027"],
  ["Training", "280 hours of AI and machine learning at Deep Brain, grade A"],
  ["Awards", "1st place at Hackathon Aqaba 2026, 4th place in a NASA competition"],
];
