"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import Image from "next/image";
import { X } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"; // Adjust path based on your setup

// Mock assets - replace with your actual imports
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";

const images = [
  { src: gallery1, alt: "Fashion photography", category: "Fashion" },
  { src: gallery2, alt: "Brutalist architecture", category: "Architecture" },
  { src: gallery3, alt: "Portrait of a man", category: "Portraits" },
  { src: gallery4, alt: "Street photography", category: "Street" },
  { src: gallery5, alt: "Still life", category: "Still Life" },
  { src: gallery6, alt: "Landscape", category: "Landscape" },
];

const categories = ["All", ...Array.from(new Set(images.map((img) => img.category)))];

const GalleryItem = ({ image, index, onClick }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onClick={onClick}
      className="group relative overflow-hidden cursor-pointer rounded-md border border-gray-300 "
    >
      <div className="relative aspect-4/5 overflow-hidden">
        <motion.div 
            className="w-full h-full" 
            whileHover={{ scale: 1.05 }} 
            transition={{ duration: 0.6 }}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
            placeholder="blur"
          />
        </motion.div>
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center z-10">
           <span className="text-white text-xs tracking-widest uppercase bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
             View Project
           </span>
        </div>
      </div>
    </motion.div>
  );
};

const Gallery = () => {
  const [api, setApi] = useState();
  const [isOpen, setIsOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  
  const filteredImages = useMemo(() => {
    if (activeCategory === "All") return images;
    return images.filter((img) => img.category === activeCategory);
  }, [activeCategory]);

  // Sync carousel to the clicked index
  const openCarousel = (index) => {
    setIsOpen(true);
    // Timeout ensures the API is ready after the AnimatePresence entry
    setTimeout(() => {
        api?.scrollTo(index, true);
    }, 10);
  };

  return (
    <>
      <section id="work" className="py-32 bg-background">
        <div className="container mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="font-serif text-5xl mb-8">Selected Works</h2>
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 rounded-full text-xs uppercase tracking-widest cursor-pointer transition-all ${
                    activeCategory === cat ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-secondary/80"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredImages.map((image, index) => (
                <GalleryItem
                  key={image.src.src || image.src}
                  image={image}
                  index={index}
                  onClick={() => openCarousel(index)}
                />
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Fullscreen Carousel Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-10"
          >
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 z-[110] p-3 hover:bg-secondary rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <Carousel 
                setApi={setApi} 
                className="w-full max-w-5xl"
                opts={{ loop: true }}
            >
              <CarouselContent>
                {filteredImages.map((image, index) => (
                  <CarouselItem key={index} className="flex flex-col items-center justify-center">
                    <div className="relative aspect-[4/5] w-full max-h-[70vh] md:max-h-[80vh]">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        className="object-contain"
                        priority
                      />
                    </div>
                    <div className="mt-6 text-center">
                        <p className="text-sm uppercase tracking-[0.3em] text-primary">{image.category}</p>
                        <p className="text-muted-foreground mt-2">{image.alt}</p>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="hidden md:block">
                <CarouselPrevious className="-left-12 border-none bg-transparent hover:bg-secondary" />
                <CarouselNext className="-right-12 border-none bg-transparent hover:bg-secondary" />
              </div>
            </Carousel>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Gallery;