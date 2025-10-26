import { ReactNode } from "react";
import Navbar from "./Navbar";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">{children}</main>
      <footer className="bg-muted/30 border-t mt-auto">
        <div className="container mx-auto px-4 py-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <img src={logo} alt="Arun CSC Centre" className="h-12" />
                <div>
                  <h3 className="font-bold text-lg">Arun CSC Centre</h3>
                  <p className="text-sm text-muted-foreground">Your Digital Service Partner</p>
                </div>
              </div>
              <p className="text-muted-foreground text-sm">
                Providing comprehensive government and private digital services 
                in Dharmapuri with professionalism and care.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
              <p className="text-muted-foreground text-sm">
                Dharmapuri, Tamil Nadu<br />
                Phone: +91-9876543210<br />
                Email: info@aruncsc.com
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
              <div className="flex flex-col gap-2 text-sm">
                <Link to="/services" className="text-muted-foreground hover:text-foreground">All Services</Link>
                <Link to="/about" className="text-muted-foreground hover:text-foreground">About Us</Link>
                <Link to="/privacy" className="text-muted-foreground hover:text-foreground">Privacy Policy</Link>
                <Link to="/terms" className="text-muted-foreground hover:text-foreground">Terms of Service</Link>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Arun CSC Centre. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
