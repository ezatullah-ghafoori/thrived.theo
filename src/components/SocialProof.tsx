const SocialProof = () => {
  return (
    <section className="py-16 bg-secondary/50">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="text-3xl font-heading font-bold text-primary mb-2">6,000+</div>
              <div className="text-muted-foreground">Certificates issued</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-heading font-bold text-primary mb-2">95%</div>
              <div className="text-muted-foreground">Claim rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-heading font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">Events powered</div>
            </div>
          </div>
          
          <p className="text-sm text-muted-foreground italic">
            Trusted by endurance events across Europe
          </p>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;