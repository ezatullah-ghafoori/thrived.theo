import { Database, Palette, Share2 } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      icon: Database,
      title: "Connect timing",
      description: "Link your timing system (MYLAPS, RACE RESULT) or upload CSV results. We sync official finish times and participant data.",
      number: "01"
    },
    {
      icon: Palette,
      title: "Set template",
      description: "Customize your certificate template with event branding, colors, and sponsor placements. Preview before publishing.",
      number: "02"
    },
    {
      icon: Share2,
      title: "Participants claim & share",
      description: "Athletes receive QR codes or email links to claim their verifiable certificates. They can share anywhere with built-in proof.",
      number: "03"
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
              How It Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Simple setup, powerful results in three steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {steps.map((step, index) => (
              <div key={index} className="text-center relative">
                <div className="relative mb-8">
                  <div className="w-20 h-20 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <step.icon className="w-10 h-10 text-primary" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                    <span className="text-xs font-mono font-bold text-accent-foreground">{step.number}</span>
                  </div>
                </div>
                
                <h3 className="text-xl font-heading font-semibold mb-4">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-full w-12 h-0.5 bg-border transform translate-x-1/2" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;