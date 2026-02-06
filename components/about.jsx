"use client";

import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef } from "react";

const statVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.6 + i * 0.15,
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function About() {
  const ref = useRef(null);
  const contentRef = useRef(null);
  const isInView = useInView(contentRef, { once: true, margin: "-100px" });
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [120, -120]);
  const decorY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const stats = [
    { value: "12+", label: "Years Experience" },
    { value: "200+", label: "Projects" },
    { value: "15", label: "Awards" },
  ];

  return (
    <section id="about" ref={ref} className="py-32 md:py-40 bg-secondary overflow-hidden">
      <motion.div style={{ opacity }} className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Text Content */}
          <div ref={contentRef}>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="text-sm tracking-[0.4em] uppercase text-primary mb-6 font-medium"
            >
              About Me
            </motion.p>
            
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-10 leading-[1.1]"
            >
              Stories Through{" "}
              <motion.span 
                className="italic font-light inline-block"
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                Light
              </motion.span>
            </motion.h2>

            <motion.div 
              className="space-y-6 text-muted-foreground leading-[1.8]"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <p>
                I am a fine art photographer with over a decade of experience in capturing evocative portraits and editorial work. My passion lies in creating images that transcend the ordinary, inviting viewers into a world of emotion and narrative.
              </p>
              <p>
                My work has been featured in numerous publications and exhibitions worldwide, earning recognition for its timeless quality and artistic vision. I believe that photography is not just about capturing moments, but about telling stories that resonate on a deeper level.
              </p>
            </motion.div>

            <div className="mt-14 flex flex-wrap gap-12">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  custom={i}
                  variants={statVariants}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                >
                  <motion.p 
                    className="font-serif text-5xl text-foreground"
                    initial={{ scale: 0.8 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.6 + i * 0.15, type: "spring" }}
                  >
                    {stat.value}
                  </motion.p>
                  <p className="text-sm tracking-[0.2em] uppercase text-muted-foreground mt-2">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Parallax Decorative Element */}
          <motion.div
            style={{ y }}
            className="relative hidden lg:block"
          >
            <motion.div 
              className="aspect-4/5 bg-card rounded-2xl border   border-gray-400 z-20 flex items-center justify-center overflow-hidden"
              style={{ boxShadow: "var(--shadow-soft)" }}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true }}
            >
              <div className="text-center p-16">
                <motion.p 
                  className="font-serif text-5xl text-muted-foreground/30 italic leading-[1.3]"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  viewport={{ once: true }}
                >
                    "Photography is the story I fail to put into words."
                </motion.p>
              </div>
            </motion.div>

            {/* Floating accents */}
            <motion.div
              style={{ y: decorY }}
              className="absolute -top-8 -right-8 w-32 h-32 rounded-full border -z-50 bg-primary/10 border-gray-400"
            />
            
            <motion.div
              style={{ y: decorY }}
              className="absolute -bottom-6 -left-6 w-20 h-20 rounded-full bg-primary/10"
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}