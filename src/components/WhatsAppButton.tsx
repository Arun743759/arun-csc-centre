import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export const WhatsAppButton = () => {
  const phoneNumber = "919876543210"; // WhatsApp number without + or spaces
  const message = encodeURIComponent(
    "Hello! I'm interested in your services at Arun CSC Centre."
  );

  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <Button
      onClick={handleWhatsAppClick}
      className="fixed bottom-6 left-6 h-14 w-14 rounded-full shadow-lg z-50 bg-[#25D366] hover:bg-[#20BA5A]"
      size="icon"
    >
      <MessageCircle className="h-6 w-6 text-white" fill="currentColor" />
    </Button>
  );
};
