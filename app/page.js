"use client";

import { useState, useEffect } from "react";
import LoadingScreen from "@/components/loadingScreen";
import Hero from "@/components/hero";
import Gallery from "@/components/gallery";
import About from "@/components/about";
import Contact from "@/components/contact";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Standard practice: Ensure the scroll position is at the top on refresh
    window.scrollTo(0, 0);

    // Simulate loading time for assets
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <LoadingScreen isLoading={isLoading} />
      
      
      <main className="bg-background">
        <Hero />
        <Gallery />
        <About />
        <Contact />
      </main>
      
      
    </>
  );
}