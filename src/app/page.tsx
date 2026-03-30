"use client";
import HomeBannerSection from "@/sections/home-banner-section";
import AboutSection from "@/sections/about-section";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

export default function Home() {
  const { scrollYProgress } = useScroll();

  // The brush stays fixed on the screen, but we animate its viewpoint Y
  const brushY = useTransform(scrollYProgress, [0.05, 1.5], ["48vh", "200vh"]);
  
  // The paint trail is now absolute to the page. 
  // It starts at 55vh and its height grows exactly with the scroll progress + brush movement
  const paintHeight = useTransform(scrollYProgress, [0.05, 1.5], ["0vh", "145vh"]);
  const paintOpacity = useTransform(scrollYProgress, [0.05, 0.1], [0, 1]);

  return (
    <main className="relative">
      {/* Global Brush (Fixed to Screen) */}
      <div className="fixed inset-0 pointer-events-none z-20 flex justify-center">
        <div className="relative w-full max-w-7xl h-full flex justify-center">
            <motion.div 
                style={{ y: brushY }}
                className="absolute top-0 z-10 flex justify-center"
            >
                <Image 
                    src="/images/brush.png" 
                    alt="Brush" 
                    width={500} 
                    height={500} 
                    className="object-contain rotate-[-30deg] ml-16 -mt-16" 
                />
            </motion.div>
        </div>
      </div>

      {/* Page Sections (Scrolling) */}
      <div className="relative z-10">
        {/* Sticky Paint Trail (Absolute to Page) */}
        <div className="absolute top-0 inset-x-0 bottom-0 pointer-events-none z-0 flex justify-center">
            <div className="relative w-full max-w-7xl h-full flex justify-center">
                <motion.div 
                    style={{ height: paintHeight, opacity: paintOpacity }}
                    className="w-[325px] bg-accent absolute top-[55vh] z-0 origin-top"
                />
            </div>
        </div>
        
        <HomeBannerSection />
        <AboutSection />
      </div>
    </main>
  );
}
