import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Stethoscope, Leaf, Music, HeartPulse, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import ConsultationForm from "@/components/ConsultationForm";
import TrustBadges from "@/components/TrustBadges";
import heroImg from "@/assets/hero-clinic.jpg";
import doctorImg from "@/assets/doctor-portrait.jpg";
import panchakarmaImg from "@/assets/panchakarma.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.6 } }),
};

const services = [
  { icon: Leaf, title: "Panchakarma Therapy", desc: "Deep detoxification and rejuvenation through five classical purification therapies." },
  { icon: HeartPulse, title: "Chronic Disease Management", desc: "Root-cause approach to diabetes, skin disorders, and lifestyle diseases." },
  { icon: Stethoscope, title: "Personalized Consultation", desc: "In-depth Prakriti analysis and customized treatment protocols." },
  { icon: Music, title: "Naad Siddhanta Therapy", desc: "Sound-based healing integrated with classical Ayurvedic principles." },
];

const testimonials = [
  { name: "Rajesh M.", text: "After years of medication, Balsagar Ayurveda helped me manage my diabetes naturally. The personalized approach made all the difference.", rating: 5 },
  { name: "Priya S.", text: "Dr. Panwar's scientific approach to Ayurveda is unlike anything I've experienced. My chronic skin condition improved significantly.", rating: 5 },
  { name: "Anil K.", text: "The Panchakarma program was life-changing. I feel rejuvenated and my energy levels have never been better.", rating: 5 },
];

const Index = () => {
  return (
    <main className="pb-16 md:pb-0">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImg} alt="Balsagar Ayurveda clinic interior" className="w-full h-full object-cover" loading="eager" />
          <div className="absolute inset-0 bg-gradient-hero" />
        </div>
        <div className="container relative z-10 py-20">
          <div className="max-w-2xl">
            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
              <span className="inline-block bg-accent/20 text-accent px-4 py-1.5 rounded-full text-sm font-medium mb-6 backdrop-blur-sm border border-accent/30">
                🌿 Ayurvedic Doctor in Indore
              </span>
            </motion.div>
            <motion.h1
              className="text-4xl md:text-6xl font-serif font-bold text-primary-foreground leading-tight mb-6"
              initial="hidden" animate="visible" variants={fadeUp} custom={1}
            >
              Scientific Ayurveda for{" "}
              <span className="text-gradient-gold">Root-Cause Healing</span>
            </motion.h1>
            <motion.p
              className="text-lg text-primary-foreground/80 mb-8 leading-relaxed max-w-lg"
              initial="hidden" animate="visible" variants={fadeUp} custom={2}
            >
              Personalized treatments by Dr. Nitul Panwar — combining ancient Ayurvedic wisdom with modern clinical understanding for lasting health.
            </motion.p>
            <motion.div className="flex flex-wrap gap-4" initial="hidden" animate="visible" variants={fadeUp} custom={3}>
              <Link to="/contact">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2 text-base">
                  Book Consultation <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <a href="tel:+919876543210">
                <Button size="lg" variant="secondary" className="text-base font-semibold">
                  📞 Call Now
                </Button>
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-8 -mt-8 relative z-20">
        <div className="container">
          <TrustBadges />
        </div>
      </section>

      {/* Doctor Profile */}
      <section className="py-20 bg-gradient-warm">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6 }}
            >
              <img
                src={doctorImg}
                alt="Dr. Nitul Panwar - Ayurvedic Doctor"
                className="rounded-2xl shadow-warm w-full max-w-md mx-auto aspect-[3/4] object-cover"
                loading="lazy"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6 }}
            >
              <span className="inline-block bg-secondary text-secondary-foreground text-xs font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wider uppercase">
                Meet Your Doctor
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">
                Dr. Nitul Panwar
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                With a deep understanding of both traditional Ayurveda and modern biological sciences, 
                Dr. Panwar brings a unique scientific perspective to holistic healing. His approach 
                integrates Prakriti analysis, histological understanding, and classical Ayurvedic 
                treatment protocols.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Specializing in chronic disease management and Panchakarma therapy, Dr. Panwar has 
                helped hundreds of patients find lasting relief through root-cause healing rather 
                than symptom suppression.
              </p>
              <Link to="/about">
                <Button variant="outline" className="gap-2">
                  Read Full Story <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20">
        <div className="container">
          <SectionHeading
            badge="Our Services"
            title="Comprehensive Ayurvedic Care"
            subtitle="From detoxification to chronic disease management, we offer personalized healing rooted in scientific Ayurveda."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                className="bg-card p-6 rounded-2xl shadow-card border border-border hover:shadow-warm transition-shadow group"
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              >
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <s.icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg font-semibold mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/services">
              <Button variant="outline" className="gap-2">
                View All Services <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container">
          <SectionHeading
            badge="Why Balsagar"
            title="What Sets Us Apart"
            subtitle="A doctor-led clinic committed to scientific Ayurveda and lasting patient outcomes."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Root-Cause Approach", desc: "We don't suppress symptoms. We identify and address the fundamental imbalance causing your condition." },
              { title: "Scientific Methodology", desc: "Integrating biological sciences, histology, and modern diagnostics with traditional Ayurvedic protocols." },
              { title: "Personalized Treatment", desc: "Every treatment plan is customized based on your unique Prakriti, condition, and lifestyle factors." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                className="text-center p-8 rounded-2xl bg-primary-foreground/5 border border-primary-foreground/10"
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.15 }}
              >
                <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl font-serif font-bold text-accent">{i + 1}</span>
                </div>
                <h3 className="font-serif text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-primary-foreground/70 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Panchakarma Feature */}
      <section className="py-20 bg-gradient-warm">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeading
                badge="Featured Treatment"
                title="Panchakarma Detox Programs"
                subtitle="Experience the transformative power of Ayurveda's most comprehensive purification therapy."
                center={false}
              />
              <ul className="space-y-3 mb-8">
                {["Deep tissue detoxification", "Rejuvenation of body systems", "Immune system strengthening", "Stress & anxiety relief", "Digestive health restoration"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-muted-foreground">
                    <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/services">
                <Button className="gap-2">
                  Learn More <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }} transition={{ duration: 0.6 }}
            >
              <img
                src={panchakarmaImg}
                alt="Panchakarma treatment at Balsagar Ayurveda"
                className="rounded-2xl shadow-warm w-full object-cover aspect-square"
                loading="lazy"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container">
          <SectionHeading
            badge="Patient Stories"
            title="Trusted by Hundreds"
            subtitle="Real experiences from patients who found lasting healing through scientific Ayurveda."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                className="bg-card p-8 rounded-2xl shadow-card border border-border"
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6 italic">"{t.text}"</p>
                <p className="font-semibold text-foreground">{t.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lead Capture */}
      <section className="py-20 bg-secondary">
        <div className="container max-w-2xl">
          <SectionHeading
            badge="Get Started"
            title="Book Your Consultation"
            subtitle="Take the first step towards root-cause healing. Fill in your details and we'll get back to you within 24 hours."
          />
          <div className="bg-card p-8 rounded-2xl shadow-warm border border-border">
            <ConsultationForm />
          </div>
        </div>
      </section>
    </main>
  );
};

export default Index;
