"use client";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

export default function Hero() {
  const scrollToProjects = () => {
    const element = document.getElementById("projects");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* Background gradient animation */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 dark:opacity-10 animate-blob" />
        <div className="absolute top-0 -right-4 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 dark:opacity-10 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 dark:opacity-10 animate-blob animation-delay-4000" />
      </div>

      <div className="container mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block"
            >
              <span className="px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-600/10 border border-blue-500/20 text-sm font-medium text-foreground">
                👋 Welcome to my portfolio
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground"
            >
              Hi, I'm <span className="text-gradient">Karthik Balachandar</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl text-muted-foreground"
            >
              I'm a{" "}
              <TypeAnimation
                sequence={[
                  "Senior Software Engineer",
                  2000,
                  "Frontend Expert",
                  2000,
                  "Next.js Specialist",
                  2000,
                  "React Developer",
                  2000,
                  "Problem Solver",
                  2000,
                ]}
                wrapper="span"
                speed={50}
                className="font-semibold text-foreground"
                repeat={Infinity}
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-lg text-muted-foreground leading-relaxed"
            >
              With 8 years of experience crafting exceptional digital
              experiences. Specialized in building scalable web applications
              using Next.js, React, and modern web technologies. Passionate
              about clean code, performance, and creating intuitive user
              interfaces.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <button
                onClick={scrollToProjects}
                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-medium hover:shadow-lg transition-all hover:scale-105"
              >
                View My Work
              </button>
              <button
                onClick={scrollToContact}
                className="px-6 py-3 border border-border text-foreground rounded-full font-medium hover:bg-accent hover:text-accent-foreground transition-all"
              >
                Get In Touch
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="grid grid-cols-3 gap-6 pt-8"
            >
              <div>
                <div className="text-3xl font-bold text-gradient">8+</div>
                <div className="text-sm text-muted-foreground">
                  Years Experience
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gradient">20+</div>
                <div className="text-sm text-muted-foreground">
                  Projects Completed
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gradient">10K+</div>
                <div className="text-sm text-muted-foreground">
                  Users Served
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Visual Element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="relative"
          >
            <div className="relative w-full max-w-lg mx-auto">
              {/* Code window mockup */}
              <div className="rounded-2xl bg-card border border-border p-6 shadow-2xl">
                <div className="flex gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="font-mono text-sm space-y-2 text-card-foreground">
                  <div>
                    <span className="text-purple-500">const</span>{" "}
                    <span className="text-blue-500">developer</span> = {"{"}
                  </div>
                  <div className="pl-4">
                    <span className="text-green-500">name</span>:{" "}
                    <span className="text-yellow-500">
                      "Karthik Balachandar"
                    </span>
                    ,
                  </div>
                  <div className="pl-4">
                    <span className="text-green-500">role</span>:{" "}
                    <span className="text-yellow-500">
                      "Senior Software Engineer"
                    </span>
                    ,
                  </div>
                  <div className="pl-4">
                    <span className="text-green-500">skills</span>: [
                  </div>
                  <div className="pl-8">
                    <span className="text-yellow-500">"Next.js"</span>,
                    <span className="text-yellow-500"> "React"</span>,
                    <span className="text-yellow-500"> "TypeScript"</span>,
                  </div>
                  <div className="pl-8">
                    <span className="text-yellow-500">"Tailwind CSS"</span>,
                    <span className="text-yellow-500"> "Node.js"</span>
                  </div>
                  <div className="pl-4">],</div>
                  <div className="pl-4">
                    <span className="text-green-500">passion</span>:{" "}
                    <span className="text-yellow-500">
                      "Building amazing user experiences"
                    </span>
                  </div>
                  <div>{"}"}</div>
                </div>
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-4 -right-4 px-3 py-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs rounded-full"
              >
                Open to Work
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                className="absolute -bottom-4 -left-4 px-3 py-1 bg-gradient-to-r from-green-500 to-teal-600 text-white text-xs rounded-full"
              >
                Available for Freelance
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
