import { motion, useInView } from "framer-motion";
import { Code, Database, Layout } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "./ui/badge";
import { useRef, useState } from "react";
import instaVid from "@/assets/Insta_clone_short.mp4";

const iconMap = {
  code: Code,
  database: Database,
  layout: Layout,
};

// Animation variants with a bottom offset and blur effect
const containerVariants = {
  hidden: { opacity: 0, y: 10, scale: 0.8, filter: "blur(5px)" },
  visible: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
};

const headerVariants = {
  hidden: { opacity: 0, y: 10, filter: "blur(5px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

const imageVariants = {
  hidden: { opacity: 0, y: 10, filter: "blur(5px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

const textVariants = {
  hidden: { opacity: 0, y: 10, filter: "blur(5px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

function SkillButton({ icon, label }) {
  const Icon = iconMap[icon];
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.2 }}
    >
      <Badge variant="secondary" className="gap-1 px-2 py-1">
        <Icon className="w-4 h-4" />
        {label}
      </Badge>
    </motion.div>
  );
}

// Define your project data here
const projects = [
  {
    id: 1,
    image: "/path/to/your/image1.jpg", // Provide an image path
    title: "Instagram clone",
    video : instaVid,
    description: "A brief description of Project One and its main features.",
    skills: [
      { icon: "code", label: "JavaScript" },
      { icon: "database", label: "SQL" },
      { icon: "layout", label: "React" },
    ],
  },
  {
    id: 2,
    image: "/path/to/your/image2.jpg", // Provide another image path
    title: "Project Two",
    description: "A brief description of Project Two and its main features.",
    skills: [
      { icon: "code", label: "JavaScript" },
      { icon: "database", label: "SQL" },
      { icon: "layout", label: "React" },
    ],
  },
  // Add more project objects as needed
];

function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { triggerOnce: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="flex flex-col w-[45vw]"
    >
      <motion.h2
        variants={headerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-3"
      >
        Projects
      </motion.h2>
      <div className="grid grid-cols-3 gap-5 md:grid-cols-2 sm:grid-cols-1">
        {projects.map((project, index) => (
          <Card key={project.id} className="w-[20vw] overflow-hidden">
            <motion.div
              variants={imageVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              transition={{ duration: 0.3, ease: "easeOut", delay: index * 0.1 }}
              className="relative h-48"
            >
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
            </motion.div>
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <motion.h2
                    variants={textVariants}
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                    transition={{ delay: 0.2 + index * 0.1, ease: "easeOut" }}
                    className="text-lg font-bold"
                  >
                    {project.title}
                  </motion.h2>
                  <motion.p
                    variants={textVariants}
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                    transition={{ delay: 0.3 + index * 0.1, ease: "easeOut" }}
                    className="text-muted-foreground mt-1"
                  >
                    {project.description}
                  </motion.p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.skills.map((skill, idx) => (
                  <SkillButton
                    key={idx}
                    icon={skill.icon}
                    label={skill.label}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </motion.div>
  );
}

export default Projects;
