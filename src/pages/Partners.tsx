import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Handshake, Calendar, Users, Zap, Shield, Award } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import cyclistHero from "@/assets/athlete-cyclist-hero.jpg";

const Partners = () => {
  const scrollToContact = () => {
    const element = document.getElementById('partnership-contact');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const services = [
    {
      icon: Certificate,
      title: "Event Certificates",
      description: "Branded digital certificates for race finishers with custom designs and sponsor integration."
    },
    {
      icon: Users,
      title: "White-Label Platform",
      description: "Complete certificate management system with your branding for ongoing events."
    },
    {
      icon: Zap,
      title: "API Integration",
      description: "Seamless integration with your existing event management and timing systems."
    }
  ];

  const benefits = [
    {
      icon: Shield,
      title: "Enhanced Credibility",
      description: "Blockchain verification adds authenticity and prevents fraud"
    },
    {
      icon: Award,
      title: "Premium Experience",
      description: "Elevate your event with cutting-edge digital certificates"
    },
    {
      icon: Users,
      title: "Increased Engagement",
      description: "Athletes love sharing verified achievements on social media"
    }
  ];

  function Certificate(props: any) {
    return <Award {...props} />;
  }

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0">
            <img src={cyclistHero} alt="Cyclist athlete in action" className="w-full h-full object-cover opacity-30" />
            <div className="absolute inset-0 bg-gradient-to-r from-dark/80 via-primary/60 to-dark/80" />
          </div>
          
          {/* Content */}
          <div className="relative z-10 container mx-auto px-4 text-center">
            <div className="max-w-4xl mx-auto">
              <Handshake className="w-16 h-16 mx-auto mb-6 text-white" />
              <h1 className="text-4xl md:text-6xl font-heading font-bold hero-text mb-6">
                Partner with Strived
              </h1>
              <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
                Elevate your events with verifiable digital certificates. Join leading race organizers, 
                sports clubs, and corporate wellness programs using Strived.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" onClick={scrollToContact} className="btn-accent text-lg px-8 py-4 hover-lift">
                  Book Partnership Demo
                </Button>
                <Button size="lg" className="btn-accent text-lg px-8 py-4 hover-lift">
                  View Case Studies
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
                  Our Partnership Services
                </h2>
                <p className="text-xl text-muted-foreground">
                  Flexible solutions for events of any size
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {services.map((service, index) => (
                  <Card key={index} className="p-8 text-center hover-lift">
                    <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-primary to-primary-glow rounded-full flex items-center justify-center">
                      <service.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-heading font-semibold mb-4">{service.title}</h3>
                    <p className="text-muted-foreground">{service.description}</p>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-20 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
                  Why Partner with Strived?
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {benefits.map((benefit, index) => (
                  <Card key={index} className="p-8 text-center hover-lift">
                    <benefit.icon className="w-12 h-12 mx-auto mb-4 text-primary" />
                    <h3 className="text-xl font-heading font-semibold mb-4">{benefit.title}</h3>
                    <p className="text-muted-foreground">{benefit.description}</p>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section id="partnership-contact" className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
                  Let's Discuss Your Partnership
                </h2>
                <p className="text-xl text-muted-foreground">
                  Tell us about your event and how we can help elevate the athlete experience
                </p>
              </div>

              <Card className="p-8">
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Organization Name</label>
                      <Input placeholder="Your organization or event name" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Contact Person</label>
                      <Input placeholder="Your name" />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Email</label>
                      <Input type="email" placeholder="your.email@example.com" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Phone</label>
                      <Input placeholder="Your phone number" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Event Type</label>
                    <Input placeholder="e.g., Marathon, Triathlon, Corporate Wellness, Sports Club" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Expected Participants</label>
                      <Input placeholder="Number of athletes/participants" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Event Frequency</label>
                      <Input placeholder="e.g., Annual, Monthly, One-time" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Tell us about your needs</label>
                    <Textarea 
                      placeholder="Describe your event, current certificate process, and what you'd like to achieve with Strived..."
                      rows={5}
                    />
                  </div>

                  <div className="text-center">
                    <Button size="lg" className="text-lg px-8 py-4">
                      Send Partnership Inquiry
                    </Button>
                  </div>
                </form>
              </Card>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 bg-secondary/50">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <div className="text-3xl font-heading font-bold text-primary mb-2">50+</div>
                  <div className="text-muted-foreground">Partner Events</div>
                </div>
                <div>
                  <div className="text-3xl font-heading font-bold text-primary mb-2">6,000+</div>
                  <div className="text-muted-foreground">Certificates Issued</div>
                </div>
                <div>
                  <div className="text-3xl font-heading font-bold text-primary mb-2">95%</div>
                  <div className="text-muted-foreground">Partner Satisfaction</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Partners;