import { motion } from "framer-motion";
import { ArrowRight, Leaf, HeartPulse, Stethoscope, Music } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import ConsultationForm from "@/components/ConsultationForm";
import panchakarmaImg from "@/assets/panchakarma.jpg";
import herbsImg from "@/assets/herbs-banner.jpg";

const servicesList = [
  {
    icon: Leaf,
    title: "Panchakarma Detox Programs",
    image: panchakarmaImg,
    who: "Individuals dealing with toxin buildup, chronic fatigue, digestive issues, or seeking deep rejuvenation.",
    how: "A structured five-fold purification therapy including Vamana, Virechana, Basti, Nasya, and Raktamokshana — tailored to your body type.",
    benefits: ["Complete body detoxification", "Immune system strengthening", "Improved digestion & metabolism", "Mental clarity & stress relief", "Anti-aging & rejuvenation"],
  },
  {
    icon: HeartPulse,
    title: "Diabetes & Lifestyle Disorder Management",
    image: herbsImg,
    who: "Patients with Type 2 diabetes, hypertension, obesity, thyroid disorders, and metabolic syndrome.",
    how: "Root-cause analysis through Prakriti assessment, combined with herbal formulations, dietary protocols, and lifestyle restructuring.",
    benefits: ["Natural blood sugar regulation", "Reduced dependency on medication", "Weight management", "Improved energy & vitality", "Long-term health stability"],
  },
  {
    icon: Stethoscope,
    title: "Skin & Chronic Condition Treatments",
    who: "Those suffering from eczema, psoriasis, acne, arthritis, allergies, and autoimmune conditions.",
    how: "Internal detoxification combined with specialized external therapies, herbal medicines, and anti-inflammatory dietary plans.",
    benefits: ["Reduction of chronic inflammation", "Skin health restoration", "Pain & stiffness relief", "Immune modulation", "Preventive long-term care"],
  },
  {
    icon: Music,
    title: "Sound Therapy (Naad Siddhanta)",
    who: "Individuals dealing with stress, anxiety, insomnia, emotional imbalances, or seeking deeper spiritual healing.",
    how: "Integration of specific sound frequencies and vibrations based on classical Naad Siddhanta principles to restore energetic balance.",
    benefits: ["Deep stress & anxiety relief", "Improved sleep quality", "Emotional balance", "Enhanced meditation & focus", "Nervous system harmonization"],
  },
];

const Services = () => (
  <main className="pb-16 md:pb-0">
    {/* Hero */}
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container text-center">
        <motion.h1
          className="text-4xl md:text-5xl font-serif font-bold mb-4"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        >
          Our Services
        </motion.h1>
        <p className="text-primary-foreground/80 max-w-xl mx-auto text-lg">
          Comprehensive Ayurvedic treatments designed to heal from the root
        </p>
      </div>
    </section>

    {/* Services */}
    {servicesList.map((s, i) => (
      <section key={s.title} className={`py-20 ${i % 2 === 0 ? "bg-gradient-warm" : ""}`}>
        <div className="container">
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-start ${i % 2 !== 0 ? "lg:direction-rtl" : ""}`}>
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={i % 2 !== 0 ? "lg:order-2" : ""}
            >
              {s.image ? (
                <img src={s.image} alt={s.title} className="rounded-2xl shadow-warm w-full object-cover aspect-video" loading="lazy" />
              ) : (
                <div className="rounded-2xl bg-secondary aspect-video flex items-center justify-center">
                  <s.icon className="w-20 h-20 text-primary/30" />
                </div>
              )}
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: 0.1 }}
              className={i % 2 !== 0 ? "lg:order-1" : ""}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                  <s.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <h2 className="text-2xl md:text-3xl font-serif font-bold">{s.title}</h2>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Who is it for?</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">{s.who}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">How it works</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">{s.how}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Expected Benefits</h4>
                  <ul className="space-y-1.5">
                    {s.benefits.map((b) => (
                      <li key={b} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" /> {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <Link to="/contact">
                <Button className="gap-2">
                  Book This Treatment <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    ))}

    {/* CTA */}
    <section className="py-20 bg-secondary">
      <div className="container max-w-2xl">
        <SectionHeading
          badge="Ready to Heal?"
          title="Book Your Consultation Today"
          subtitle="Take the first step towards root-cause healing with Dr. Nitul Panwar."
        />
        <div className="bg-card p-8 rounded-2xl shadow-warm border border-border">
          <ConsultationForm />
        </div>
      </div>
    </section>
  </main>
);

export default Services;
