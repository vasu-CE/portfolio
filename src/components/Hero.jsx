import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { LinkIcon, Rocket } from "lucide-react";
import Profile from "@/assets/Profile4.png";
// Define a variant for the "come from the bottom with blur" effect.
const bottomBlurVariant = {
  hidden: { opacity: 0, y: 10, filter: "blur(5px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export default function Hero() {
  return (
    <motion.section
      variants={bottomBlurVariant}
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="min-h-screen w-full flex bg-white text-black"
    >
      <div className="flex flex-col h-screen items-start justify-between">
        {/* Profile Section */}
        <div className="flex flex-col w-[45vw] max-w-[50vw] mt-32 lg:flex-row items-center lg:items-start justify-between">
          {/* Text content */}
          <div className="order-1 lg:order-1 space-y-4 lg:max-w-2xl text-center lg:text-left">
            <motion.h1
              variants={bottomBlurVariant}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="text-4xl sm:text-5xl font-bold tracking-tight bg-gradient-to-r from-black to-gray-600 bg-clip-text text-transparent"
            >
              Full Stack Developer
            </motion.h1>

            <motion.p
              variants={bottomBlurVariant}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.2, duration: 0.4, ease: "easeOut" }}
              className="text-lg sm:text-xl text-gray-600 max-w-[30vw]"
            >
              Hey, I am Vasu Kamani, a Computer Engineering student at CSPIT. I am a full-stack developer
              with an interest in developing efficient web applications.
            </motion.p>

            <motion.div
              variants={bottomBlurVariant}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.3, duration: 0.4, ease: "easeOut" }}
              className="pt-4 flex gap-4 justify-center lg:justify-start"
            >
              <Button
                variant="default"
                className="px-8 py-4 text-base font-medium rounded-xl bg-black hover:bg-gray-700 transition-colors shadow-lg group"
              >
                <Rocket className="w-5 h-5 mr-2 group-hover:rotate-45 transition-transform" />
                Start Collaboration
              </Button>
              <Button
                variant="outline"
                className="px-8 py-4 text-base font-medium rounded-xl border-2 border-gray-800 hover:bg-gray-100 transition-colors shadow-lg group"
              >
                <LinkIcon className="w-5 h-5 mr-2 group-hover:rotate-45 transition-transform" />
                Connect
              </Button>
            </motion.div>
          </div>

          {/* Profile picture */}
          <motion.div
            variants={bottomBlurVariant}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.4, duration: 0.4, ease: "easeOut" }}
            className="order-2 lg:order-2 relative rounded-full overflow-hidden border-4 border-gray-100 shadow-lg"
          >
            <div className="absolute " />
            <img
              src={Profile}
              alt="Profile"
              className="relative z-10 w-44 h-44 object-cover object-top"
            />
          </motion.div>
        </div>

        {/* About Section */}
        <motion.div
          variants={bottomBlurVariant}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.5, duration: 0.4, ease: "easeOut" }}
          className="pt-16 max-w-[40vw] mb-10 space-y-3 text-center lg:text-left"
        >
          <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900">
            About
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            I am a passionate and self-driven developer with experience in
            full-stack web development and competitive programming. The kinds of
            projects I have handled include social media platforms with
            efficient backend systems and AI-powered recommendation engines. I
            love learning new technologies and contributing to open-source
            projects.
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
}
