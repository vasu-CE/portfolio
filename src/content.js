export const EMAIL = "vasukamani.ce@gmail.com";

export const profiles = [
  { label: "GitHub", href: "https://github.com/vasu-CE" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/vasu-kamani-11a07b277/" },
  { label: "LeetCode", href: "https://leetcode.com/u/vasu_kamani/" },
];

export const codepie = {
  url: "https://codepie.jalaymovaliya.com",
  contestsUrl: "https://codepie.jalaymovaliya.com/contests",
  team: [
    { name: "Jalay Movaliya", href: "https://www.linkedin.com/in/jalaymovaliya" },
    { name: "Krishnapal Jadeja", href: "https://www.linkedin.com/in/krishnapaljadeja" },
  ],
  built: [
    {
      title: "Isolated judging",
      detail:
        "Hidden tests run in a separate Judge0 cluster. Verdicts stream back to the student over Server-Sent Events.",
    },
    {
      title: "A move to Go",
      detail:
        "The API went from Node.js, Express and Prisma to Go with chi, pgx and sqlc.",
    },
    {
      title: "Room for a rush",
      detail:
        "It has handled 6,000+ code runs an hour in contests with 500+ participants, and 1,000 submissions a minute in load tests.",
    },
  ],
  stack: "Go, PostgreSQL, Judge0, Server-Sent Events, React, Monaco, TypeScript, Docker",
};

export const projects = [
  {
    name: "ZapLink",
    summary:
      "Share a file with a QR code or short link, and decide who can open it and for how long.",
    points: [
      "Links can expire, ask for a password, or stop after a set number of downloads.",
      "Files are encrypted in storage and delivered through Cloudinary.",
      "Uploads are drag and drop, with previews as they arrive.",
    ],
    stack: "Node.js, Express.js, React, PostgreSQL, Cloudinary",
    links: [
      { label: "Backend code", href: "https://github.com/vasu-CE/ZapLink_backend" },
      { label: "Frontend code", href: "https://github.com/vasu-CE/Zaplink_frontend" },
    ],
  },
  {
    name: "StoryTeller",
    summary:
      "Reads a repository’s history and explains how the project got to where it is.",
    points: [
      "Works through 500+ commits per repository to find milestones and who drove them.",
      "A chatbot answers questions about the repository and remembers the session.",
      "Caching skips repeat AI calls, and Ollama takes over when the main model is unavailable.",
    ],
    stack: "React, Node.js, PostgreSQL, Prisma, Groq, Docker",
    links: [
      { label: "Backend code", href: "https://github.com/vasu-CE/StoryTeller_backend" },
      { label: "Frontend code", href: "https://github.com/vasu-CE/storyTeller_frontend" },
    ],
  },
];

export const experience = [
  {
    role: "Backend Developer",
    organization: "Medkart",
    period: "August 2026 to present",
    location: "Ahmedabad, India",
    summary:
      "Building UI-CMS, a Next.js platform that renders other applications’ frontends from JSON, with configurable actions, conditions, and ISR/CSR events.",
    points: [
      "Added product search with Meilisearch.",
      "Made APIs faster with Redis caching.",
      "Contribute to the Laravel systems behind Admin POS, Store POS and warehouse management.",
    ],
  },
  {
    role: "Backend Developer Intern",
    organization: "CHARUSAT University",
    period: "April to July 2026",
    location: "Remote",
    summary:
      "Built the system that runs academic projects for 1,000–1,200 students and 100+ faculty members, using Node.js, Express.js and PostgreSQL.",
    points: [
      "Replaced paper forms with automatic project allocation and mentor assignment.",
      "Generated student IDs from department, semester and degree.",
      "Added a search that pulls up a student’s whole team at once.",
    ],
  },
];

export const skills = [
  { label: "Languages", items: "C, C++, JavaScript, TypeScript, PHP, SQL" },
  { label: "Backend", items: "Node.js, Express.js, REST APIs, Prisma, Socket.IO" },
  { label: "Frontend", items: "React, Next.js, Tailwind CSS, HTML" },
  { label: "Databases", items: "PostgreSQL, MongoDB, MySQL" },
  { label: "Tools", items: "Git, GitHub, Docker, Postman, Cloudinary" },
];

export const recognition = [
  { result: "1st runner-up", event: "OdooX Amalthea, IIT Gandhinagar" },
  { result: "Winner", event: "Sprintathon, open-source contribution" },
  { result: "Top 7 finalist", event: "OdooX NMIT Bangalore Hackathon" },
  { result: "1st runner-up", event: "Hacktoberfest, open-source contribution" },
];
