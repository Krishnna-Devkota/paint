"use client";
import ImageShowcase from "@/components/image-showcase";
import Image from "next/image";
import Container from "@/global/container";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const HomeBannerSection = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll();

    const brushY = useTransform(scrollYProgress, [0.02, 0.8], [0, 1000]);
    const paintHeight = useTransform(scrollYProgress, [0.02, 0.8], [0, 1000]);
    const paintOpacity = useTransform(scrollYProgress, [0.02, 0.05], [0, 1]);

    return (
       <div ref={containerRef} className="relative">
       <Container className="h-screen">
        <section className="flex flex-col items-center justify-center text-center"> 
            <h1 className="text-7xl font-accent mb-6 leading-[0.85] max-w-4xl">
                Brighten Your Home <br />
                With Professional Painting
            </h1>
            <p className="text-xl font-sans max-w-2xl leading-relaxed">
                With 10+ years of professional painting experience, we combine craftsmanship and 
                premium materials to create exceptional finishes that stand the test of time.
            </p>
        </section>
        <section className="flex items-start justify-between gap-4 mt-16 w-full h-[600px]">
            <ImageShowcase curveSide="left" className="w-[30%] h-[500px] -mt-16">
                <Image src="/images/exterior.jpeg" alt="Showcase Left" fill className="object-cover" />
            </ImageShowcase>
            
            <div className="flex-1 flex flex-col items-center relative -mt-16">
                <motion.div 
                    style={{ height: paintHeight, opacity: paintOpacity }}
                    className="w-[325px] bg-accent absolute top-24 z-0 origin-top"
                />
                <motion.div 
                    style={{ y: brushY }}
                    className="relative z-10 flex justify-center"
                >
                    <Image 
                        src="/images/brush.png" 
                        alt="Brush" 
                        width={500} 
                        height={500} 
                        className="object-contain rotate-[-30deg] ml-16 -mt-2" 
                    />
                </motion.div>
            </div>

            <ImageShowcase curveSide="right" className="w-[30%] h-[500px] -mt-16">
                <Image src="/images/interior.jpeg" alt="Showcase Right" fill className="object-cover" />
            </ImageShowcase>
        </section>
       </Container>
       </div>
    )
}

export default HomeBannerSection;