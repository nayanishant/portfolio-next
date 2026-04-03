"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Github, ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Hack Club Website",
    description: "A digital hub for the college tech community.",
    image: "/assets/Hack Club.png",
    technologies: ["React", "CSS", "JS"],
    codeLink: "https://github.com/nayanishant/Hack-Club",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    title: "SheepyShops",
    description: "Modern e-commerce landing experience.",
    image: "/assets/SheepyShops.png",
    technologies: ["HTML", "CSS", "JS"],
    demoLink: "https://nayanishant.github.io/SheepyShops/index.html",
    codeLink: "https://github.com/nayanishant/SheepyShops",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Campus Connect",
    description: "Social networking platform for students.",
    image: "/assets/campusconnect.png",
    technologies: ["React", "Node", "MongoDB"],
    demoLink: "https://campus-connect-phi.vercel.app/",
    codeLink: "https://github.com/nayanishant/peace-hub",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Chitr",
    description: "Sleek image sharing platform.",
    image: "/assets/chitr.png",
    technologies: ["Next.js", "TypeScript", "Tailwind"],
    codeLink: "https://github.com/nayanishant/chitr",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Gemini ChatBot",
    description: "Advanced AI conversational agent.",
    image: "/assets/chatbot.png",
    technologies: ["React", "Gemini AI", "Express"],
    demoLink: "https://gemini-porrfolio.vercel.app/chat",
    codeLink: "https://github.com/nayanishant/gemini",
    span: "md:col-span-2 md:row-span-1",
  }
];

export function ProjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="projects" className="py-32 bg-background flex flex-col items-center" ref={ref}>
      <div className="container px-4 md:px-6 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <h2 className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4 font-medium">Portfolio</h2>
          <h3 className="text-4xl md:text-5xl font-heading font-extrabold tracking-tight">Selected Works</h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px] w-full max-w-7xl">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`${project.span} group relative overflow-hidden rounded-3xl border border-border/50 bg-card`}
            >
              <div className="absolute inset-0 z-0">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-40 group-hover:opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
              </div>

              <div className="relative z-10 h-full flex flex-col justify-end p-8 space-y-4">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <h4 className="text-2xl font-bold tracking-tight">{project.title}</h4>
                    <p className="text-muted-foreground/80 font-medium">{project.description}</p>
                  </div>
                  <div className="flex gap-4">
                    <Link href={project.codeLink} target="_blank" className="p-2 rounded-full bg-background/50 backdrop-blur-md border border-border/50 hover:bg-foreground hover:text-background transition-colors duration-300">
                      <Github className="w-5 h-5" />
                    </Link>
                    {project.demoLink && (
                      <Link href={project.demoLink} target="_blank" className="p-2 rounded-full bg-background/50 backdrop-blur-md border border-border/50 hover:bg-foreground hover:text-background transition-colors duration-300">
                        <ArrowUpRight className="w-5 h-5" />
                      </Link>
                    )}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full bg-foreground/5 text-foreground/70 backdrop-blur-md border border-foreground/5">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
