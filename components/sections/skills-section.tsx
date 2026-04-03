"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    name: "Frontend",
    skills: ["TypeScript", "JavaScript", "HTML5 & CSS3"]
  },
  {
    name: "Frameworks",
    skills: ["React.js", "Next.js", "Framer Motion", "Tailwind CSS"]
  },
  {
    name: "Backend",
    skills: ["Node.js", "Express.js", "Flask", "Hono.js", "REST APIs", "MongoDB", "Python"]
  },
  {
    name: "Other",
    skills: ["Git & Version Control", "Performance Optimization", "UI/UX Design", "Responsive Design", "Accessibility", "Figma"]
  }
];

export function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="skills" className="py-32 bg-background flex flex-col items-center" ref={ref}>
      <div className="container px-4 md:px-6 max-w-4xl flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-24"
        >
          <h2 className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4 font-medium">Capabilities</h2>
          <h3 className="text-4xl md:text-5xl font-heading font-extrabold tracking-tight">Technical Arsenal</h3>
        </motion.div>

        <div className="space-y-24 w-full">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={catIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: catIndex * 0.1 }}
              className="space-y-10"
            >
              <h4 className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground/50 font-bold">
                {category.name}
              </h4>
              <div className="flex flex-wrap justify-center gap-4">
                {category.skills.map((skill, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                    transition={{ duration: 0.4, delay: (catIndex * 0.2) + (index * 0.05) }}
                    className="px-6 py-3 rounded-full border border-border/50 bg-card hover:bg-foreground hover:text-background transition-colors duration-300 text-sm font-medium tracking-wide"
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}