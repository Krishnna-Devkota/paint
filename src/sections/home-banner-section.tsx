"use client";
import ImageShowcase from "@/components/image-showcase";
import Image from "next/image";
import Container from "@/global/container";

const HomeBannerSection = () => {
    return (
       <Container className="h-screen overflow-hidden">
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
                {/* Global brush will render over this space */}
            </div>

            <ImageShowcase curveSide="right" className="w-[30%] h-[500px] -mt-16">
                <Image src="/images/interior.jpeg" alt="Showcase Right" fill className="object-cover" />
            </ImageShowcase>
        </section>
       </Container>
    )
}

export default HomeBannerSection;