import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground">
    <div className="container py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <h3 className="text-2xl font-serif font-bold mb-4">🌿 Balsagar Ayurveda</h3>
          <p className="text-primary-foreground/80 max-w-md leading-relaxed">
            Scientific Ayurveda for root-cause healing. Personalized treatments by Dr. Nitul Panwar, 
            combining ancient wisdom with modern clinical understanding.
          </p>
        </div>

        <div>
          <h4 className="font-serif text-lg font-semibold mb-4">Quick Links</h4>
          <nav className="flex flex-col gap-2">
            {[
              { label: "Home", to: "/" },
              { label: "About", to: "/about" },
              { label: "Services", to: "/services" },
              { label: "Knowledge Hub", to: "/blog" },
              { label: "Contact", to: "/contact" },
            ].map((l) => (
              <Link key={l.to} to={l.to} className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h4 className="font-serif text-lg font-semibold mb-4">Contact</h4>
          <div className="flex flex-col gap-3 text-sm text-primary-foreground/80">
            <a href="tel:+919876543210" className="flex items-center gap-2 hover:text-primary-foreground transition-colors">
              <Phone className="w-4 h-4" /> +91 98765 43210
            </a>
            <a href="mailto:info@balsagarayurveda.com" className="flex items-center gap-2 hover:text-primary-foreground transition-colors">
              <Mail className="w-4 h-4" /> info@balsagarayurveda.com
            </a>
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
              249 Avantika Nagar, Scheme No 51, Indore, MP
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center text-sm text-primary-foreground/60">
        © {new Date().getFullYear()} Balsagar Ayurveda. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
