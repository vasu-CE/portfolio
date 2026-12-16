import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Code, Database, Layout, Github, ExternalLink, ChevronDown, ChevronUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "./ui/badge";
import instaVid from "@/assets/Insta_clone_short.mp4";
import getConnect from "@/assets/getConnect.png";

const iconMap = {
  code: Code,
  database: Database,
  layout: Layout,
};

function SkillButton({ icon, label }) {
  const Icon = iconMap[icon];
  return (
    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
      <Badge variant="secondary" className="flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary">
        <Icon className="w-4 h-4" />
        {label}
      </Badge>
    </motion.div>
  );
}

const projects = [
  {
    id: 1,
    title: "Get Connect",
    image: getConnect,
    description: "Get Connect is a dynamic social networking platform designed to connect users globally based on shared interests. It features real-time chat, AI-powered Chat, friend connections, and a seamless user experience. With a strong focus on privacy and security, Get Connect enables meaningful interactions while ensuring a user-friendly interface.",
    skills: [
      { icon: "layout", label: "React" },
      { icon: "code", label: "Express.js" },
      { icon: "code", label: "ShadCn" },
      { icon: "database", label: "MongoDB" },
    ],
    github: "https://github.com/vasu-CE/GetConnect",
    liveDemo: "https://getconnect.onrender.com/",
  },
  {
    id: 2,
    title: "Instagram Clone",
    video: instaVid,
    description: "Instagram Clone is a full-stack web application replicating core features of Instagram. It allows users to create accounts, upload and share images, follow other users, like and comment on posts, and engage in real-time messaging using Socket.io. Built with a React frontend, Express.js backend, and MongoDB database.",
    skills: [
      { icon: "code", label: "Express.js" },
      { icon: "database", label: "MongoDB" },
      { icon: "layout", label: "React" },
      { icon: "code", label: "Socket.io" },
    ],
    github: "https://github.com/vasu-CE/instagram",
    liveDemo: "https://your-live-demo.com",
  },
];

function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { triggerOnce: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 10, scale: 0.8, filter: "blur(5px)" }}
      animate={inView ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" } : {}}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="w-full max-w-[970px] ml-[-135px] px-4"
    >
      <motion.h2 className="text-3xl font-bold text-center text-gray-900 mb-6">
        Projects
      </motion.h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </motion.div>
  );
}

function ProjectCard({ project }) {
  const [expanded, setExpanded] = useState(false);
  const shortDescription = project.description.slice(0, 100) + "...";

  return (
    <Card className="rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
      <motion.div className="relative h-56">
        {project.image ? (
          <img src={project.image} alt={project.title} className="object-cover w-full h-full" />
        ) : (
          <div
            className="relative w-full h-full"
            onMouseEnter={(e) => e.currentTarget.querySelector("video").play()}
            onMouseLeave={(e) => e.currentTarget.querySelector("video").pause()}
          >
            <video
              src={project.video}
              className="object-cover h-full w-full absolute top-0 left-0"
              loop
              muted
              playsInline
            />
          </div>
        )}
      </motion.div>
      <CardContent className="p-5">
        <h2 className="text-xl font-semibold">{project.title}</h2>
        <p className="text-gray-600 mt-2">
          {expanded ? project.description : shortDescription}
        </p>
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center text-blue-600 hover:text-blue-800 mt-2 text-sm font-medium"
        >
          {expanded ? "Show Less" : "Read More"}
          {expanded ? <ChevronUp className="w-4 h-4 ml-1" /> : <ChevronDown className="w-4 h-4 ml-1" />}
        </button>
        <div className="flex flex-wrap gap-2 mt-3">
          {project.skills.map((skill, idx) => (
            <SkillButton key={idx} icon={skill.icon} label={skill.label} />
          ))}
        </div>
        <div className="flex gap-3 mt-5">
          <Button asChild variant="outline">
            <a href={project.github} target="_blank" rel="noopener noreferrer">
              <Github className="w-5 h-5 mr-2" /> GitHub
            </a>
          </Button>
          <Button asChild className="bg-blue-600 hover:bg-blue-700">
            <a href={project.liveDemo} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="w-5 h-5 mr-2" /> Live Demo
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default Projects;
