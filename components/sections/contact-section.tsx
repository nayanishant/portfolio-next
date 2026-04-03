"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

export function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="contact" className="py-48 bg-background flex flex-col items-center" ref={ref}>
      <div className="container px-4 md:px-6 mx-auto flex flex-col items-center">
        <div className="flex flex-col items-center text-center space-y-12 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <h2 className="text-sm uppercase tracking-[0.3em] text-muted-foreground font-medium">Contact</h2>
            <h3 className="text-5xl md:text-7xl font-heading font-extrabold tracking-tight">Let&apos;s build something.</h3>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed italic">
              Currently available for new opportunities and collaborations on high-impact projects.
            </p>
            <a 
              href="mailto:nayanishant.info@gmail.com" 
              className="group inline-flex items-center gap-6 text-2xl md:text-4xl font-heading font-extrabold tracking-tight border-b-2 border-transparent hover:border-foreground transition-all duration-500 pb-2"
            >
              nayanishant.info@gmail.com
              <ArrowRight className="w-8 h-8 md:w-12 md:h-12 transition-transform duration-500 group-hover:translate-x-4" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="pt-20 flex gap-8"
          >
            <a href="https://github.com/nayanishant" target="_blank" className="text-sm uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors">GitHub</a>
            <a href="https://www.linkedin.com/in/nishant-nayan-773480193/" target="_blank" className="text-sm uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors">LinkedIn</a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
