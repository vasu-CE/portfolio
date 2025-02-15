import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { GraduationCap, Book } from "lucide-react";
import charusatImg from "@/assets/charusat.jpeg";
import schoolImg from "@/assets/school.jpg";

export default function EducationSection() {
  const educationData = [
    {
      degree: "Bachelor of Computer Engineering",
      institution: "Charusat University",
      duration: "2023 - 2027",
      description: "Focus on Software Development",
      icon: <GraduationCap className="w-6 h-6" />,
      image: charusatImg,
      result: "9.01 CGPA",
      link :"https://www.charusat.ac.in/"
    },
    {
      degree: "12th Science",
      institution: "A Success School",
      duration: "2021 - 2022",
      description: "",
      icon: <Book className="w-6 h-6" />,
      image : schoolImg,
      result: "98.02 PR",
    },
  ];

  return (
    <section className="max-w-6xl px-4 py-20">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }} // Animates when 50% is in view
        className="text-4xl font-bold mb-16"
      >
        Education
      </motion.h2>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute ml-1 w-1 h-full bg-gray-200 rounded-full -translate-x-1/2" />

        <div className="space-y-8">
          {educationData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{amount: 0.5 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative"
            >
              <Card className="relative hover:text-blue-600 ml-9 w-[46%] p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className="text-white absolute -left-14 top-4 w-12 h-12 rounded-full bg-black/80 flex items-center justify-center">
                  {item.icon}
                </div>
                <div className="flex items-center gap-3 mb-4">
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.institution}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                  )}
                  <h3 className="text-xl font-semibold">{item.degree}</h3>
                </div>
                <a href={item.link} target="_blank" className="text-gray-600 w-fit hover:text-gray-900 mb-2 flex gap-1 items-center cursor-pointer">
                  {item.institution}
                  <small>({item.result})</small>
                </a>
                <p className="text-sm text-gray-500 mb-2">{item.duration}</p>
                <p className="text-gray-700">{item.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
