import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-finish-line.jpg";
const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  return <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img src={heroImage} alt="Athletes crossing finish line" className="w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark/80 via-primary/60 to-dark/80" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-heading font-bold hero-text mb-6">
            Finish. Verified.
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">Turn every race finish into a verifiable digital medal-on-chain, shareable, unfakeable.</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="btn-accent text-lg px-8 py-4 hover-lift" onClick={() => scrollToSection('contact')}>
              Book a demo
            </Button>
            <Button size="lg" className="btn-accent text-lg px-8 py-4 hover-lift" onClick={() => scrollToSection('how-it-works')}>
              See how it works
            </Button>
          </div>
          
          <p className="text-lg md:text-xl text-white/80 mt-8 font-medium italic">
            "Earned once, kept forever"
          </p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 animate-bounce">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M7 10L12 15L17 10H7Z" fill="currentColor" />
        </svg>
      </div>
    </section>;
};
export default Hero;