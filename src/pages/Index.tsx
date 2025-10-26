import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen">
      <section className="relative py-20 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground">
              Welcome to Arun CSC Centre
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-muted-foreground">
              Your trusted partner for digital services in Dharmapuri
            </p>
            <p className="text-lg mb-8 text-muted-foreground max-w-2xl mx-auto">
              We provide 20+ government and private services including Aadhaar, PAN Card, Passport, 
              Voter ID, Ration Card, RC Book, train tickets, and more. Fast processing with door-step service available.
            </p>
            <div className="flex gap-4 justify-center">
              <Button size="lg" asChild>
                <Link to="/about">Learn More</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="tel:+919876543210">Contact Us</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our Services</h2>
          <div className="grid md:grid-cols-3 gap-8">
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
