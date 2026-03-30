import Container from "@/global/container";

const AboutSection = () => {
  return (
    <Container className="h-screen overflow-hidden flex flex-col justify-center items-center text-center bg-box-1 text-white">
      <h2 className="text-6xl font-accent mb-8">Our Heritage</h2>
      <p className="text-xl max-w-3xl leading-relaxed">
        Founded on the principles of precision and passion, Deeves Paint has been 
        transforming homes for over a decade. We don't just apply color; we protect 
        your investment and bring your vision to life with artisanal care.
      </p>
    </Container>
  )
}

export default AboutSection;