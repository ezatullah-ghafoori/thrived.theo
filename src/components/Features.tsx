import { Shield, Zap, Award } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Shield,
      title: "Verifiable certificates",
      description: "Blockchain-backed proof that anyone can instantly verify as authentic, with event details and personal stats embedded."
    },
    {
      icon: Zap,
      title: "Frictionless claiming",
      description: "Athletes claim their certificate via QR code or email link - no crypto wallet required, works on any device."
    },
    {
      icon: Award,
      title: "Organizer-branded",
      description: "White-label certificates showcase your event branding and can include sponsor placements and special perks."
    }
  ];

  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
              Feature Highlights
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Everything you need to issue premium digital finisher certificates
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-card rounded-lg p-8 hover-lift">
                <div className="w-16 h-16 mb-6 bg-primary/10 rounded-lg flex items-center justify-center">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-heading font-semibold mb-4">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;