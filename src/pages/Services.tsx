import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookingModal } from "@/components/BookingModal";
import {
  IdCard,
  CreditCard,
  Book,
  Vote,
  Home,
  Car,
  Train,
  Bus,
  Receipt,
  Building,
  Shield,
  FileSignature,
  Calculator,
  Edit,
  RefreshCw,
  Users,
} from "lucide-react";

const iconMap: Record<string, any> = {
  IdCard,
  CreditCard,
  Book,
  Vote,
  Home,
  Car,
  Train,
  Bus,
  Receipt,
  Building,
  Shield,
  FileSignature,
  Calculator,
  Edit,
  RefreshCw,
  Users,
};

interface Service {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  duration: number;
  icon: string;
}

const services: Service[] = [
  {
    id: "1",
    name: "Aadhaar Enrollment",
    description: "New Aadhaar card enrollment with biometric capture",
    category: "Government",
    price: 100,
    duration: 30,
    icon: "IdCard",
  },
  {
    id: "2",
    name: "Aadhaar Update",
    description: "Update your existing Aadhaar details",
    category: "Government",
    price: 50,
    duration: 20,
    icon: "RefreshCw",
  },
  {
    id: "3",
    name: "PAN Card New",
    description: "Apply for new PAN card",
    category: "Government",
    price: 150,
    duration: 25,
    icon: "CreditCard",
  },
  {
    id: "4",
    name: "PAN Card Correction",
    description: "Correct details on existing PAN card",
    category: "Government",
    price: 100,
    duration: 20,
    icon: "Edit",
  },
  {
    id: "5",
    name: "Passport Application",
    description: "New passport application assistance",
    category: "Government",
    price: 300,
    duration: 45,
    icon: "Book",
  },
  {
    id: "6",
    name: "Passport Renewal",
    description: "Passport renewal service",
    category: "Government",
    price: 250,
    duration: 40,
    icon: "RefreshCw",
  },
  {
    id: "7",
    name: "Voter ID New",
    description: "New voter ID registration",
    category: "Government",
    price: 80,
    duration: 25,
    icon: "Vote",
  },
  {
    id: "8",
    name: "Voter ID Correction",
    description: "Correct voter ID details",
    category: "Government",
    price: 60,
    duration: 20,
    icon: "Edit",
  },
  {
    id: "9",
    name: "Ration Card New",
    description: "Apply for new ration card",
    category: "Government",
    price: 120,
    duration: 30,
    icon: "Home",
  },
  {
    id: "10",
    name: "Ration Card Update",
    description: "Update family details in ration card",
    category: "Government",
    price: 80,
    duration: 25,
    icon: "Users",
  },
  {
    id: "11",
    name: "RC Book Services",
    description: "Vehicle registration certificate services",
    category: "Vehicle",
    price: 200,
    duration: 35,
    icon: "Car",
  },
  {
    id: "12",
    name: "Driving License",
    description: "Apply for or renew driving license",
    category: "Vehicle",
    price: 250,
    duration: 40,
    icon: "Car",
  },
  {
    id: "13",
    name: "Train Ticket Booking",
    description: "Book train tickets online",
    category: "Travel",
    price: 50,
    duration: 15,
    icon: "Train",
  },
  {
    id: "14",
    name: "Bus Ticket Booking",
    description: "Book bus tickets",
    category: "Travel",
    price: 30,
    duration: 10,
    icon: "Bus",
  },
  {
    id: "15",
    name: "Digital Signature",
    description: "Get digital signature certificate",
    category: "Business",
    price: 500,
    duration: 45,
    icon: "FileSignature",
  },
  {
    id: "16",
    name: "GST Registration",
    description: "GST registration assistance",
    category: "Business",
    price: 1000,
    duration: 60,
    icon: "Receipt",
  },
  {
    id: "17",
    name: "Income Tax Filing",
    description: "Income tax return filing",
    category: "Business",
    price: 800,
    duration: 60,
    icon: "Calculator",
  },
  {
    id: "18",
    name: "Banking Services",
    description: "Account opening and banking assistance",
    category: "Financial",
    price: 150,
    duration: 30,
    icon: "Building",
  },
  {
    id: "19",
    name: "Insurance Services",
    description: "Life and general insurance services",
    category: "Financial",
    price: 200,
    duration: 45,
    icon: "Shield",
  },
  {
    id: "20",
    name: "Bill Payments",
    description: "Electricity, water, and other bill payments",
    category: "Utility",
    price: 20,
    duration: 10,
    icon: "Receipt",
  },
];

const Services = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", ...new Set(services.map((s) => s.category))];
  const filteredServices =
    selectedCategory === "All"
      ? services
      : services.filter((s) => s.category === selectedCategory);

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Our Services</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive government and private services at your fingertips. Book
            appointments for all your document needs.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredServices.map((service) => {
            const Icon = iconMap[service.icon] || IdCard;
            return (
              <Card key={service.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <Badge variant="secondary">{service.category}</Badge>
                  </div>
                  <CardTitle className="mt-4">{service.name}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Price:</span>
                      <span className="font-semibold">₹{service.price}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Duration:</span>
                      <span className="font-semibold">{service.duration} mins</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button
                    className="w-full"
                    onClick={() => setSelectedService(service)}
                  >
                    Book Appointment
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>

      {selectedService && (
        <BookingModal
          isOpen={!!selectedService}
          onClose={() => setSelectedService(null)}
          service={selectedService}
        />
      )}
    </div>
  );
};

export default Services;
