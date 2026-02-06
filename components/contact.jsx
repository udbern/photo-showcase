"use client";

import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useState, useRef } from "react";
import { Mail, MapPin, Instagram } from "lucide-react";
import { toast } from "sonner"; // Correct direct import

const contactInfoVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: 0.3 + i * 0.1,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function Contact() {
  const sectionRef = useRef(null);
  const formRef = useRef(null);
  const isFormInView = useInView(formRef, { once: true, margin: "-100px" });
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0.8]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Sonner toast syntax
    toast.success("Message sent", {
      description: "Thank you for reaching out. I'll get back to you soon.",
    });

    setFormData({ name: "", email: "", message: "" });
  };

  const contactInfo = [
    { icon: Mail, label: "hello@elenamoreau.com", href: "mailto:hello@elenamoreau.com" },
    { icon: MapPin, label: "Paris, France", href: null },
    { icon: Instagram, label: "@elenamoreau", href: "#" },
  ];

  return (
    <section id="contact" ref={sectionRef} className="py-32 md:py-40 bg-background overflow-hidden">
      <motion.div style={{ opacity }} className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.p
            className="text-sm tracking-[0.4em] uppercase text-primary mb-6 font-medium"
          >
            Get in Touch
          </motion.p>
          <motion.h2
            className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground leading-[1.1]"
          >
            Let&apos;s Create{" "}
            <motion.span
              className="italic font-light inline-block"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              Together
            </motion.span>
          </motion.h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 max-w-5xl mx-auto">
          {/* Contact Info */}
          <motion.div style={{ y }} className="space-y-10">
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true }}
              className="text-muted-foreground leading-[1.8] text-lg"
            >
              Whether you&apos;re looking for editorial photography, portraits, or
              creative collaborations, I&apos;d love to hear from you.
            </motion.p>

            <div className="space-y-6">
              {contactInfo.map((item, i) => (
                <motion.div
                  key={item.label}
                  custom={i}
                  variants={contactInfoVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="flex items-center gap-5"
                >
                  <motion.div 
                    className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center"
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <item.icon className="w-5 h-5 text-primary" />
                  </motion.div>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <span className="text-muted-foreground">{item.label}</span>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            ref={formRef}
            initial={{ opacity: 0, y: 50 }}
            animate={isFormInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onSubmit={handleSubmit}
            className="space-y-8 bg-card p-10 rounded-2xl border border-gray-300"
            style={{ boxShadow: "var(--shadow-soft)" }}
          >
            {[
              { name: "name", type: "text", placeholder: "Your Name", delay: 0.3 },
              { name: "email", type: "email", placeholder: "Your Email", delay: 0.4 },
            ].map((field) => (
              <motion.div
                key={field.name}
                initial={{ opacity: 0, x: 20 }}
                animate={isFormInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: field.delay, ease: [0.22, 1, 0.36, 1] }}
              >
                <input
                  type={field.type}
                  placeholder={field.placeholder}
                  value={formData[field.name]}
                  onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                  required
                  className="w-full bg-transparent border-b border-border py-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                />
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={isFormInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <textarea
                placeholder="Tell me about your project"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                rows={4}
                className="w-full bg-transparent border-b border-border py-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none"
              />
            </motion.div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full rounded-full bg-foreground text-background py-4 text-sm tracking-[0.2em] uppercase hover:bg-primary hover:text-primary-foreground transition-all duration-500"
            >
              Send Message
            </motion.button>
          </motion.form>
        </div>
      </motion.div>
    </section>
  );
};

