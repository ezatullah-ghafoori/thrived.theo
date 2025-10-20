import { Shield, FileX, Clock } from "lucide-react";

const ProblemSolution = () => {
  const problems = [
    {
      icon: FileX,
      title: "Paper certificates disappear",
      description: "PDFs get lost, links break, and paper fades away."
    },
    {
      icon: Shield,
      title: "Easy to fake results",
      description: "Anyone can photoshop a certificate or forge completion times."
    },
    {
      icon: Clock,
      title: "Support ticket overload",
      description: "Constant requests for replacement certificates and proof verification."
    }
  ];

  const solutions = [
    {
      title: "Tamper-proof verification",
      description: "Blockchain-backed certificates that anyone can instantly verify as authentic."
    },
    {
      title: "Permanent digital record",
      description: "Your achievements are preserved forever, accessible from anywhere."
    },
    {
      title: "Frictionless claiming",
      description: "Athletes claim via QR code or email - no wallet required."
    }
  ];

  const outcomes = [
    {
      title: "Differentiated race experience",
      description: "Offer premium digital memorabilia that boosts participant satisfaction."
    },
    {
      title: "Verified social sharing",
      description: "Athletes proudly showcase achievements with built-in proof of authenticity."
    },
    {
      title: "Sponsor activation opportunities",
      description: "Link exclusive perks and rewards to verified completions."
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Problem */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
              The Problem with Traditional Race Certificates
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {problems.map((problem, index) => (
                <div key={index} className="text-center hover-lift">
                  <div className="w-16 h-16 mx-auto mb-4 bg-destructive/10 rounded-full flex items-center justify-center">
                    <problem.icon className="w-8 h-8 text-destructive" />
                  </div>
                  <h3 className="font-heading font-semibold mb-2">{problem.title}</h3>
                  <p className="text-muted-foreground text-sm">{problem.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Solution */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
              Our Solution
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {solutions.map((solution, index) => (
                <div key={index} className="text-center group cursor-pointer transform transition-all duration-500 hover:scale-105">
                  <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-primary via-primary to-primary-glow rounded-full flex items-center justify-center transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-primary/50 group-hover:scale-125 group-hover:rotate-12 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                    <div className="w-10 h-10 bg-white rounded-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-45 shadow-lg relative z-10" />
                  </div>
                  <h3 className="font-heading font-semibold mb-3 transition-all duration-300 group-hover:text-primary group-hover:scale-105">{solution.title}</h3>
                  <p className="text-muted-foreground text-sm transition-all duration-300 group-hover:text-foreground group-hover:scale-105">{solution.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Outcome */}
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
              The Outcome for Your Event
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {outcomes.map((outcome, index) => (
                <div key={index} className="text-center group cursor-pointer transform transition-all duration-500 hover:scale-105">
                  <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-accent via-accent/80 to-accent/60 rounded-full flex items-center justify-center transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-accent/50 group-hover:scale-125 group-hover:rotate-12 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                    <div className="w-10 h-10 bg-white rounded-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-45 shadow-lg relative z-10" />
                  </div>
                  <h3 className="font-heading font-semibold mb-3 transition-all duration-300 group-hover:text-accent group-hover:scale-105">{outcome.title}</h3>
                  <p className="text-muted-foreground text-sm transition-all duration-300 group-hover:text-foreground group-hover:scale-105">{outcome.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolution;