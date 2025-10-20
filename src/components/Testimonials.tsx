import { Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      quote: "Crossing the line was unforgettable and now it's officially on the record. With Strived, I claimed my verifiable finisher certificate in one tap and added it to my LinkedIn. It's proof I'll keep forever.",
      author: "Aude Le Roy",
      role: "Marathon Finisher"
    },
    {
      quote: "Strived turned each of my marathon finishes into a verifiable certificate I can share and keep forever.",
      author: "Pierre Corre", 
      role: "Ultra Runner"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
              Testimonials
            </h2>
            <p className="text-xl text-muted-foreground">
              What athletes and organizers say about Strived
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-card rounded-lg p-8 hover-lift">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                <blockquote className="text-lg leading-relaxed mb-6 italic">
                  "{testimonial.quote}"
                </blockquote>
                <div>
                  <div className="font-heading font-semibold">{testimonial.author}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;