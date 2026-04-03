"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="about" className="py-32 bg-background" ref={ref}>
      <div className="container px-4 md:px-6 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4 font-medium">About</h2>
          <h3 className="text-4xl md:text-5xl font-heading font-extrabold tracking-tight italic">The Philosophy</h3>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-12 text-center"
        >
          <p className="text-2xl md:text-3xl font-light leading-snug text-foreground/90 tracking-tight">
            I am a <span className="font-medium italic">Frontend Engineer</span> dedicated to crafting exceptional digital interfaces at the intersection of performance and elegance.
          </p>
          <div className="max-w-2xl mx-auto space-y-8 text-muted-foreground/80 font-normal leading-relaxed text-lg">
            <p>
              My background at <span className="text-foreground font-medium">Samsung Electro-Mechanics</span> and <span className="text-foreground font-medium">FernBio</span> has allowed me to delve deep into responsive and accessible UI development.
            </p>
            <p>
              I believe in a minimalist approach to software design, where every pixel serves a purpose and every interaction feels deliberate. My goal is to build products that are as intuitive as they are beautiful.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}