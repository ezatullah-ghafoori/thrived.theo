import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Trophy, Upload, Share2, Verified } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SocialProof from "@/components/SocialProof";
import Features from "@/components/Features";
import Testimonials from "@/components/Testimonials";
import swimmerHero from "@/assets/athlete-swimmer-hero.jpg";

const Athletes = () => {
  const steps = [
    {
      icon: Upload,
      title: "Upload Your Results",
      description: "Upload your race photo, finish time, and event details to create your verifiable certificate."
    },
    {
      icon: Verified,
      title: "Get Verified",
      description: "Our system verifies your results and creates a blockchain-backed certificate of your achievement."
    },
    {
      icon: Share2,
      title: "Share & Keep Forever",
      description: "Share your verified achievement on social media or add it to your professional profile."
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0">
            <img src={swimmerHero} alt="Athlete swimmer in action" className="w-full h-full object-cover opacity-30" />
            <div className="absolute inset-0 bg-gradient-to-r from-dark/80 via-primary/60 to-dark/80" />
          </div>
          
          {/* Content */}
          <div className="relative z-10 container mx-auto px-4 text-center">
            <div className="max-w-4xl mx-auto">
              <Trophy className="w-16 h-16 mx-auto mb-6 text-white" />
              <h1 className="text-4xl md:text-6xl font-heading font-bold hero-text mb-6">
                Tokenize Your Athletic Achievements
              </h1>
              <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
                Turn your race results into verifiable, shareable digital certificates. 
                Perfect for marathons, cycling events, triathlons, and more.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="btn-accent text-lg px-8 py-4 hover-lift">
                  Start Tokenizing
                </Button>
                <Button size="lg" className="btn-accent text-lg px-8 py-4 hover-lift">
                  View Sample Certificate
                </Button>
                <Button size="lg" className="btn-accent text-lg px-8 py-4 hover-lift">
                  Claim Token
                </Button>
              </div>
              <p className="text-lg md:text-xl text-white/80 mt-8 font-medium italic">
                Earned once, kept forever
              </p>
            </div>
          </div>
        </section>

        {/* Social Proof */}
        <SocialProof />

        {/* How It Works */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
                  How It Works
                </h2>
                <p className="text-xl text-muted-foreground">
                  Three simple steps to create your verifiable achievement certificate
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {steps.map((step, index) => (
                  <Card key={index} className="p-8 text-center hover-lift">
                    <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-primary to-primary-glow rounded-full flex items-center justify-center">
                      <step.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-2xl font-heading font-bold text-primary mb-2">
                      {index + 1}
                    </div>
                    <h3 className="text-xl font-heading font-semibold mb-4">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <Features />

        {/* Testimonials */}
        <Testimonials />

        {/* Benefits */}
        <section className="py-20 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
                  Why Athletes Choose Strived
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="p-6 text-center hover-lift">
                  <div className="text-2xl font-bold text-primary mb-2">Free</div>
                  <p className="text-sm text-muted-foreground">No cost to create your certificates</p>
                </Card>
                <Card className="p-6 text-center hover-lift">
                  <div className="text-2xl font-bold text-primary mb-2">Instant</div>
                  <p className="text-sm text-muted-foreground">Get your certificate in minutes</p>
                </Card>
                <Card className="p-6 text-center hover-lift">
                  <div className="text-2xl font-bold text-primary mb-2">Verifiable</div>
                  <p className="text-sm text-muted-foreground">Blockchain-backed authenticity</p>
                </Card>
                <Card className="p-6 text-center hover-lift">
                  <div className="text-2xl font-bold text-primary mb-2">Shareable</div>
                  <p className="text-sm text-muted-foreground">Perfect for LinkedIn & social media</p>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
                Ready to Tokenize Your Achievement?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Join thousands of athletes who have already created their verifiable certificates
              </p>
              <Button size="lg" className="text-lg px-8 py-4">
                Get Started Now
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Athletes;