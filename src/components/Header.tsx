import { Button } from "@/components/ui/button";
import logo from "@/assets/thrived-logo.png";
import { useLocation, useNavigate } from "react-router-dom";

const Header = () => {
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

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <img src={logo} alt="Strived" className="h-8 w-auto" />
        </div>
        
        <nav className="hidden md:flex items-center space-x-8">
          <a 
            href="/"
            className="text-foreground hover:text-primary transition-colors"
          >
            Home
          </a>
          <a 
            href="/athletes"
            className="text-foreground hover:text-primary transition-colors"
          >
            Athletes
          </a>
          <a 
            href="/partners"
            className="text-foreground hover:text-primary transition-colors"
          >
            Partners
          </a>
          <button 
            onClick={() => scrollToSection('how-it-works')}
            className="text-foreground hover:text-primary transition-colors"
          >
            How it works
          </button>
          <Button 
            onClick={() => scrollToSection('contact')}
            variant="outline"
            size="sm"
          >
            Book a demo
          </Button>
        </nav>

        <div className="md:hidden">
          <Button variant="outline" size="sm">Menu</Button>
        </div>
      </div>
    </header>
  );
};

export default Header;