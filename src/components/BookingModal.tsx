import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

const bookingSchema = z.object({
  customerName: z.string().min(2, "Name must be at least 2 characters").max(100),
  customerEmail: z.string().email("Invalid email address").max(255),
  customerPhone: z.string().min(10, "Phone must be at least 10 digits").max(15),
  notes: z.string().max(500).optional(),
});

interface Service {
  id: string;
  name: string;
  price: number;
}

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  service: Service;
}

export const BookingModal = ({ isOpen, onClose, service }: BookingModalProps) => {
  const [formData, setFormData] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    bookingDate: "",
    bookingTime: "",
    doorstepService: false,
    notes: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Validate input
      const validatedData = bookingSchema.parse({
        customerName: formData.customerName.trim(),
        customerEmail: formData.customerEmail.trim(),
        customerPhone: formData.customerPhone.trim(),
        notes: formData.notes?.trim(),
      });

      if (!formData.bookingDate || !formData.bookingTime) {
        toast({
          title: "Error",
          description: "Please select date and time",
          variant: "destructive",
        });
        return;
      }

      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        toast({
          title: "Error",
          description: "Please sign in to book services",
          variant: "destructive",
        });
        return;
      }

      const { error } = await supabase.from("bookings").insert({
        service_id: service.id,
        service_title: service.name,
        sub_service: service.name,
        user_id: user.id,
        booking_date: formData.bookingDate,
        booking_time: formData.bookingTime,
        doorstep_service: formData.doorstepService,
        notes: validatedData.notes || null,
        status: "submitted",
      });

      if (error) throw error;

      toast({
        title: "Booking Successful!",
        description: "We'll contact you shortly to confirm your appointment.",
      });

      onClose();
      setFormData({
        customerName: "",
        customerEmail: "",
        customerPhone: "",
        bookingDate: "",
        bookingTime: "",
        doorstepService: false,
        notes: "",
      });
    } catch (error) {
      console.error("Booking error:", error);
      if (error instanceof z.ZodError) {
        toast({
          title: "Validation Error",
          description: error.issues[0].message,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Error",
          description: "Failed to create booking. Please try again.",
          variant: "destructive",
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Book {service.name}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="customerName">Full Name</Label>
            <Input
              id="customerName"
              value={formData.customerName}
              onChange={(e) =>
                setFormData({ ...formData, customerName: e.target.value })
              }
              required
              maxLength={100}
            />
          </div>
          <div>
            <Label htmlFor="customerEmail">Email</Label>
            <Input
              id="customerEmail"
              type="email"
              value={formData.customerEmail}
              onChange={(e) =>
                setFormData({ ...formData, customerEmail: e.target.value })
              }
              required
              maxLength={255}
            />
          </div>
          <div>
            <Label htmlFor="customerPhone">Phone Number</Label>
            <Input
              id="customerPhone"
              type="tel"
              value={formData.customerPhone}
              onChange={(e) =>
                setFormData({ ...formData, customerPhone: e.target.value })
              }
              required
              maxLength={15}
            />
          </div>
          <div>
            <Label htmlFor="bookingDate">Preferred Date</Label>
            <Input
              id="bookingDate"
              type="date"
              value={formData.bookingDate}
              onChange={(e) =>
                setFormData({ ...formData, bookingDate: e.target.value })
              }
              required
              min={new Date().toISOString().split("T")[0]}
            />
          </div>
          <div>
            <Label htmlFor="bookingTime">Preferred Time</Label>
            <Input
              id="bookingTime"
              type="time"
              value={formData.bookingTime}
              onChange={(e) =>
                setFormData({ ...formData, bookingTime: e.target.value })
              }
              required
            />
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="doorstep"
              checked={formData.doorstepService}
              onCheckedChange={(checked) =>
                setFormData({ ...formData, doorstepService: checked as boolean })
              }
            />
            <Label htmlFor="doorstep" className="cursor-pointer">
              Door-step service required
            </Label>
          </div>
          <div>
            <Label htmlFor="notes">Additional Notes (Optional)</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) =>
                setFormData({ ...formData, notes: e.target.value })
              }
              placeholder="Any specific requirements..."
              maxLength={500}
            />
          </div>
          <div className="flex gap-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading} className="flex-1">
              {isLoading ? "Booking..." : `Book for ₹${service.price}`}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
