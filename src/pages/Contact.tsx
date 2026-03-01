import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ConsultationForm from "@/components/ConsultationForm";

const Contact = () => (
  <main className="pb-16 md:pb-0">
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container text-center">
        <motion.h1
          className="text-4xl md:text-5xl font-serif font-bold mb-4"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        >
          Contact & Booking
        </motion.h1>
        <p className="text-primary-foreground/80 max-w-xl mx-auto text-lg">
          Schedule your consultation with Dr. Nitul Panwar today
        </p>
      </div>
    </section>

    <section className="py-20">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <div>
            <SectionHeading
              badge="Book Now"
              title="Schedule Your Consultation"
              subtitle="Fill in your details and we'll confirm your appointment within 24 hours."
              center={false}
            />
            <div className="bg-card p-8 rounded-2xl shadow-warm border border-border">
              <ConsultationForm />
            </div>
          </div>

          {/* Info */}
          <div>
            <SectionHeading badge="Visit Us" title="Clinic Information" center={false} />
            <div className="space-y-6 mb-8">
              {[
                { icon: MapPin, label: "Address", value: "249 Avantika Nagar, Scheme No 51, Indore, Madhya Pradesh, India" },
                { icon: Phone, label: "Phone", value: "+91 98765 43210", href: "tel:+919876543210" },
                { icon: Mail, label: "Email", value: "info@balsagarayurveda.com", href: "mailto:info@balsagarayurveda.com" },
                { icon: Clock, label: "Hours", value: "Mon–Sat: 9:00 AM – 7:00 PM | Sun: Closed" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4 p-4 bg-card rounded-xl border border-border">
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium mb-1">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="text-foreground hover:text-primary transition-colors">{item.value}</a>
                    ) : (
                      <p className="text-foreground">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden shadow-card border border-border">
              <iframe
                title="Balsagar Ayurveda Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.5!2d75.85!3d22.72!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDQzJzEyLjAiTiA3NcKwNTEnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
);

export default Contact;
