import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, Clock, MapPin, Phone } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground leading-tight">
              Your Trusted Partner for
              <span className="text-primary"> Digital Services</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-muted-foreground">
              Comprehensive government & private services in Dharmapuri
            </p>
            <p className="text-lg mb-10 text-muted-foreground max-w-2xl mx-auto">
              20+ services including Aadhaar, PAN Card, Passport, Voter ID, Ration Card, 
              RC Book, train tickets, and more. Fast processing with door-step service available.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Button size="lg" asChild>
                <Link to="/services" className="gap-2">
                  Browse Services <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="tel:+919876543210" className="gap-2">
                  <Phone className="h-4 w-4" /> Call Now
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <CheckCircle className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Trusted Service</h3>
              <p className="text-muted-foreground">
                Reliable and authorized CSC center with years of experience
              </p>
            </div>
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Clock className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Quick Processing</h3>
              <p className="text-muted-foreground">
                Fast turnaround time for all your document needs
              </p>
            </div>
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <MapPin className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Door-Step Service</h3>
              <p className="text-muted-foreground">
                Convenient home service available for most applications
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Services Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Popular Services</h2>
            <p className="text-lg text-muted-foreground">
              Quick access to our most requested services
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <ServiceCard 
              title="Aadhaar Services"
              description="New enrollment, updates, and corrections"
            />
            <ServiceCard 
              title="PAN Card"
              description="Application and correction services"
            />
            <ServiceCard 
              title="Passport Services"
              description="Application assistance and tracking"
            />
            <ServiceCard 
              title="Voter ID"
              description="New registration and corrections"
            />
            <ServiceCard 
              title="Ration Card"
              description="Application and family updates"
            />
            <ServiceCard 
              title="RC Book Services"
              description="Vehicle registration documents"
            />
          </div>
          <div className="text-center mt-10">
            <Button size="lg" variant="outline" asChild>
              <Link to="/services" className="gap-2">
                View All Services <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

const ServiceCard = ({ title, description }: { title: string; description: string }) => (
  <div className="p-6 rounded-lg border bg-card text-card-foreground shadow-sm hover:shadow-md transition-shadow">
    <h3 className="text-xl font-semibold mb-2">{title}</h3>
    <p className="text-muted-foreground">{description}</p>
  </div>
);

export default Index;
