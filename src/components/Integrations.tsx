import { Timer, Upload, Zap } from "lucide-react";

const Integrations = () => {
  const integrations = [
    {
      name: "MYLAPS",
      description: "Direct integration with MYLAPS timing systems"
    },
    {
      name: "RACE RESULT",
      description: "Sync with RACE RESULT platforms"
    },
    {
      name: "CSV Import",
      description: "Upload any timing data via CSV files"
    },
    {
      name: "API Access",
      description: "Custom integrations with our RESTful API"
    }
  ];

  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
              Integrations
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Works with your existing timing and registration systems
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {integrations.map((integration, index) => (
              <div key={index} className="bg-card rounded-lg p-6 text-center hover-lift">
                <div className="w-12 h-12 mx-auto mb-4 bg-primary/10 rounded-lg flex items-center justify-center">
                  {index === 0 && <Timer className="w-6 h-6 text-primary" />}
                  {index === 1 && <Zap className="w-6 h-6 text-primary" />}
                  {index === 2 && <Upload className="w-6 h-6 text-primary" />}
                  {index === 3 && <Timer className="w-6 h-6 text-primary" />}
                </div>
                <h3 className="font-heading font-semibold mb-2">{integration.name}</h3>
                <p className="text-sm text-muted-foreground">{integration.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-muted-foreground">
              Need a custom integration? <a href="#contact" className="text-primary hover:underline">Get in touch</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Integrations;