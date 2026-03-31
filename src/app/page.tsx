"use client";
import HomeBannerSection from "@/sections/home-banner-section";
import AboutSection from "@/sections/about-section";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

export default function Home() {
  const { scrollYProgress } = useScroll();

  // Deep overlap and synchronized mapping for definitive zero-gap finish
  const brushY = useTransform(scrollYProgress, [0.05, 1.5], ["0vh", "30vh"]);
  const paintHeight = useTransform(
    scrollYProgress,
    [0.05, 1.5],
    ["0vh", "220vh"]
  );
  const paintOpacity = 1;

  return (
    <main className="relative">
      {/* Global Brush (Fixed to Screen) */}
      <div className="fixed inset-0 pointer-events-none z-50 flex justify-center">
        <div className="relative w-full max-w-7xl h-full flex justify-center">
            <motion.div 
                style={{ y: brushY }}
                className="absolute top-[55vh] z-100 flex justify-center -mt-24 "
            >
                <Image 
                    src="/images/brush.png" 
                    alt="Brush" 
                    width={500} 
                    height={500} 
                    className="object-contain rotate-[-30deg] ml-16" 
                />
            </motion.div>
        </div>
      </div>

      {/* Page Content Layers */}
      <div className="relative z-0">
        <HomeBannerSection />
        <AboutSection />

        {/* Sticky Paint Trail (Layered on top of backgrounds) */}
        <div className="absolute top-0 inset-x-0 bottom-0 pointer-events-none z-10 flex justify-center">
            <div className="relative w-full max-w-7xl h-full flex justify-center">
                <motion.div 
                    style={{ height: paintHeight, opacity: paintOpacity }}
                    className="w-[325px] bg-accent absolute top-[51vh] z-10 origin-top border-x border-black/5"
                />
            </div>
        </div>
      </div>
    </main>
  );
}
