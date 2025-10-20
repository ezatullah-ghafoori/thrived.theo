import logo from "@/assets/thrived-logo.png";
import { useLocation, useNavigate } from "react-router-dom";

const Footer = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToSection = (id: string) => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: id } });
      setTimeout(() => {
        const element = document.getElementById(id);
        element?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const element = document.getElementById(id);
      element?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return <footer className="bg-dark text-dark-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <img src={logo} alt="Strived" className="h-8 w-auto" />
              </div>
              <p className="text-dark-foreground/80 leading-relaxed max-w-md">Turn every race finish into a verifiable digital medal on-chain, shareable, unfakeable.</p>
            </div>
            
            <div>
              <h3 className="font-heading font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => scrollToSection('how-it-works')} className="text-dark-foreground/80 hover:text-dark-foreground transition-colors">How it works</button></li>
                <li><button onClick={() => navigate('/athletes')} className="text-dark-foreground/80 hover:text-dark-foreground transition-colors">Athlete</button></li>
                <li><button onClick={() => navigate('/partners')} className="text-dark-foreground/80 hover:text-dark-foreground transition-colors">Partner</button></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-heading font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="/privacy" className="text-dark-foreground/80 hover:text-dark-foreground transition-colors">Privacy Policy</a></li>
                <li><a href="/terms" className="text-dark-foreground/80 hover:text-dark-foreground transition-colors">Terms of Service</a></li>
                <li><a href="/security" className="text-dark-foreground/80 hover:text-dark-foreground transition-colors">Security</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-dark-foreground/20 mt-12 pt-8 text-center">
            <p className="text-sm text-dark-foreground/60">
              © 2024 Strived. All rights reserved. • Earned once. Kept forever.
            </p>
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;