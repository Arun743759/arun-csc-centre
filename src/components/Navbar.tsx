import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

const Navbar = () => {
  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="Arun CSC Centre" className="h-10" />
            <div className="flex flex-col">
              <span className="text-xl font-bold text-foreground">Arun CSC Centre</span>
              <span className="text-xs text-muted-foreground hidden sm:inline">Digital Services • Dharmapuri</span>
            </div>
          </Link>
          
          <div className="flex items-center gap-6">
            <Link to="/" className="text-sm font-medium hover:text-primary transition-colors">
              Home
            </Link>
            <Link to="/services" className="text-sm font-medium hover:text-primary transition-colors">
              Services
            </Link>
            <Link to="/about" className="text-sm font-medium hover:text-primary transition-colors">
              About
            </Link>
            <Button size="sm" asChild>
              <a href="tel:+919876543210">Contact</a>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
