import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
              Book a Demo
            </h2>
            <p className="text-xl text-muted-foreground">
              See how Strived can transform your event's finisher experience
            </p>
          </div>

          <Card className="hover-lift">
            <CardHeader>
              <CardTitle className="font-heading">Get started with Strived</CardTitle>
            </CardHeader>
            <CardContent>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name *</Label>
                    <Input id="name" placeholder="Your full name" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="organization">Organization *</Label>
                    <Input id="organization" placeholder="Event or company name" required />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="role">Role</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="organizer">Event Organizer</SelectItem>
                        <SelectItem value="timing">Timing Provider</SelectItem>
                        <SelectItem value="federation">Sports Federation</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input id="email" type="email" placeholder="your@email.com" required />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="event-size">Event Size</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Number of participants" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="small">{"< 500 participants"}</SelectItem>
                        <SelectItem value="medium">500 - 2,000 participants</SelectItem>
                        <SelectItem value="large">2,000 - 10,000 participants</SelectItem>
                        <SelectItem value="xlarge">{"> 10,000 participants"}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="timing-provider">Timing Provider</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Current timing system" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mylaps">MYLAPS</SelectItem>
                        <SelectItem value="raceresult">RACE RESULT</SelectItem>
                        <SelectItem value="csv">CSV Export</SelectItem>
                        <SelectItem value="other">Other/Not sure</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea 
                    id="message" 
                    placeholder="Tell us about your event and what you're looking to achieve..."
                    rows={4}
                  />
                </div>

                <Button type="submit" size="lg" className="w-full btn-accent text-lg">
                  Book a demo
                </Button>

                <p className="text-sm text-muted-foreground text-center">
                  Or email us directly at <a href="mailto:hello@strived.com" className="text-primary hover:underline">hello@strived.com</a>
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;