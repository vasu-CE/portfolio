import { motion } from "framer-motion";
import { Code } from "lucide-react";
import { Badge } from "./ui/badge";

function Skills() {
  const skillsData = [
    {
      category: "Languages", 
      items: ["JavaScript", "Java", "C++", "C"],
    },
    {
      category: "Frameworks & Libraries",
      items: ["React.js", "Node.js", "Express.js", "Vite", "GSAP"],
    },
    {
      category: "Tools",
      items: ["MongoDB", "ShadCN", "Tailwind CSS"],
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ amount: 0.3 }}
      transition={{ duration: 0.6, ease: [0.16, 0.77, 0.47, 0.97] }}
      className="w-[45vw] py-12 mt-5 mb-20"
    >
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ amount: 0.4 }}
        transition={{ delay: 0.2, duration: 0.6, ease: "backOut" }}
        className="text-3xl font-bold mb-8"
      >
        Technical Skills
      </motion.h2>

      <div className="space-y-8">
        {skillsData.map((category, index) => (
          <div key={category.category}>
            <div className="flex items-center gap-3 mb-4">
              <Code className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-semibold">{category.category}</h3>
            </div>

            <div className="flex flex-wrap gap-3 ml-8">
              {category.items.map((item, itemIndex) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ amount: 0.9 }}
                  transition={{
                    type: "spring",
                    stiffness: 150,
                    damping: 12,
                    delay: itemIndex * 0.05 + index * 0.15 + 0.2,
                  }}
                  whileHover={{
                    scale: 1.05,
                    transition: { type: "spring", stiffness: 300 },
                  }}
                  whileTap={{
                    scale: 0.95,
                    transition: { type: "spring", stiffness: 300, damping: 20, duration: 0.1 },
                  }}
                >
                  <Badge
                    variant="outline"
                    className="px-4 py-2 rounded-lg transition-all hover:bg-gray-100 hover:shadow-sm"
                  >
                    {item}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default Skills;
