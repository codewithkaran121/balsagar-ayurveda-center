import { Phone, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

const StickyBooking = () => (
  <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-primary p-3 flex gap-3">
    <a href="tel:+919876543210" className="flex-1 flex items-center justify-center gap-2 bg-primary-foreground/10 rounded-lg py-3 text-sm font-medium text-primary-foreground">
      <Phone className="w-4 h-4" /> Call Now
    </a>
    <Link to="/contact" className="flex-1 flex items-center justify-center gap-2 bg-accent text-accent-foreground rounded-lg py-3 text-sm font-medium">
      <Calendar className="w-4 h-4" /> Book Now
    </Link>
  </div>
);

export default StickyBooking;
