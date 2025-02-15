import { motion } from "framer-motion"

const About = () => (
  <section id="about" className="min-h-screen py-24 px-20 flex items-center">
    <div className="w-full">
      <motion.h2
        className="text-4xl font-bold text-emerald-400 mb-16"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        About Me
      </motion.h2>
      <motion.p
        className="text-xl"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        I'm a passionate full-stack developer with a keen eye for design and a love for creating seamless user
        experiences. With expertise in modern web technologies, I bring ideas to life through clean, efficient code and
        intuitive interfaces.
      </motion.p>
    </div>
  </section>
)

export default About

