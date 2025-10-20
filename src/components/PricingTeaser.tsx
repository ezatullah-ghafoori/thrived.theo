import { Button } from "@/components/ui/button";

const PricingTeaser = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="pricing" className="py-20 bg-primary/5">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
            Pricing that fits your event
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            We tailor plans to your event size, integrations, and support needs. Share a few details and we'll get you a precise quote.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-card rounded-lg p-8 hover-lift">
              <h3 className="text-xl font-heading font-semibold mb-4">Launch</h3>
              <p className="text-muted-foreground mb-6">Single races and first-time rollouts</p>
              <ul className="text-sm space-y-2 text-left mb-6">
                <li className="flex items-start">
                  <span className="text-primary mr-2">✓</span>
                  Verifiable finisher certificates
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">✓</span>
                  Share pages + social preview links
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">✓</span>
                  CSV import or timing feed integration
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">✓</span>
                  GDPR-aligned data handling
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">✓</span>
                  Basic analytics dashboard
                </li>
              </ul>
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => scrollToSection('contact')}
              >
                Request pricing
              </Button>
            </div>

            <div className="bg-card rounded-lg p-8 hover-lift border-2 border-primary relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-medium">
                Most Popular
              </div>
              <h3 className="text-xl font-heading font-semibold mb-4">Scale</h3>
              <p className="text-muted-foreground mb-6">Multi-race series and growing events</p>
              <ul className="text-sm space-y-2 text-left mb-6">
                <li className="flex items-start">
                  <span className="text-primary mr-2">✓</span>
                  Everything in Launch, plus:
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">✓</span>
                  API access & live result syncing
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">✓</span>
                  Custom certificate templates
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">✓</span>
                  Team seats & roles
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">✓</span>
                  Priority support during race week
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">✓</span>
                  Sponsor link placements
                </li>
              </ul>
              <Button 
                className="w-full btn-accent"
                onClick={() => scrollToSection('contact')}
              >
                Request pricing
              </Button>
            </div>

            <div className="bg-card rounded-lg p-8 hover-lift">
              <h3 className="text-xl font-heading font-semibold mb-4">Enterprise</h3>
              <p className="text-muted-foreground mb-6">City marathons, major series, timing partners</p>
              <ul className="text-sm space-y-2 text-left mb-6">
                <li className="flex items-start">
                  <span className="text-primary mr-2">✓</span>
                  Everything in Scale, plus:
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">✓</span>
                  SSO & advanced access controls
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">✓</span>
                  Advanced analytics & exports
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">✓</span>
                  Uptime & incident communications
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">✓</span>
                  Custom integrations & onboarding
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">✓</span>
                  Dedicated success manager
                </li>
              </ul>
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => scrollToSection('contact')}
              >
                Talk to sales
              </Button>
            </div>
          </div>

          <p className="text-sm text-muted-foreground mb-8">
            We'll align features and volume to your event specifications during a brief call.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="btn-accent"
              onClick={() => scrollToSection('contact')}
            >
              Request pricing
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => scrollToSection('contact')}
            >
              Book a demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingTeaser;