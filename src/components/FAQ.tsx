import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "Do athletes need a wallet?",
      answer: "No. Claiming works via QR code or email link; a crypto wallet is optional for advanced users who want full ownership."
    },
    {
      question: "Is personal data written on-chain?",
      answer: "No. We never store personal information on-chain. Only event metadata and cryptographic hashes are recorded, ensuring privacy compliance."
    },
    {
      question: "Which timing systems do you support?",
      answer: "We support MYLAPS, RACE RESULT, and any system that can export CSV data. We also provide API access for custom integrations."
    },
    {
      question: "How long does setup take?",
      answer: "Most organizers can publish their first certificates after a quick 15-minute configuration session. We provide full onboarding support."
    },
    {
      question: "Can certificates be customized with our branding?",
      answer: "Yes. All certificates are fully white-label and can include your event branding, colors, sponsor placements, and custom messaging."
    }
  ];

  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-muted-foreground">
              Everything you need to know about digital finisher certificates
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-card rounded-lg px-6">
                <AccordionTrigger className="text-left font-heading font-semibold">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;