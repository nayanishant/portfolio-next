"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const experiences = [
  {
    title: "Frontend Engineer",
    company: "FernBio",
    period: "April 2024 - February 2026",
    duration: "1 yr 11 mos",
    type: "Full-time",
  },
  {
    title: "UI Developer",
    company: "Samsung Electro-Mechanics",
    period: "August 2023 - December 2023",
    duration: "5 months",
    type: "Full-time",
  },
  {
    title: "UI Developer Intern",
    company: "Samsung Electro-Mechanics",
    period: "February 2023 - July 2023",
    duration: "6 months",
    type: "Internship",
  },
];

export function ExperienceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="experience" className="py-32 bg-background flex flex-col items-center" ref={ref}>
      <div className="container px-4 md:px-6 max-w-4xl flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-24"
        >
          <h2 className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">Experience</h2>
          <h3 className="text-4xl md:text-5xl font-heading font-extrabold tracking-tight">The Journey</h3>
        </motion.div>

        <div className="relative w-full max-w-3xl flex flex-col items-center">
          {/* Vertical line - centered */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-border/50 -translate-x-1/2" />
          
          <div className="space-y-32 w-full">
            {experiences.map((experience, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative flex flex-col items-center text-center group"
              >
                {/* Centered Dot */}
                <div className="absolute left-1/2 -top-12 -translate-x-1/2 h-4 w-4 rounded-full border border-border bg-background shadow-sm z-10 transition-transform duration-500 group-hover:scale-125" />
                
                <div className="space-y-6 max-w-lg pt-4">
                  <div className="space-y-2">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60 font-bold block">
                      {experience.period}
                    </span>
                    <h4 className="text-3xl font-extrabold tracking-tighter">{experience.title}</h4>
                    <p className="text-xl text-muted-foreground/70 font-medium tracking-tight italic">{experience.company}</p>
                  </div>
                  <div className="inline-block px-4 py-1.5 rounded-full border border-border/40 bg-card text-[10px] uppercase tracking-widest text-muted-foreground/60 font-bold">
                    {experience.type} • {experience.duration}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}