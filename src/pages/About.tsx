import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import TrustBadges from "@/components/TrustBadges";
import doctorImg from "@/assets/doctor-portrait.jpg";
import herbsImg from "@/assets/herbs-banner.jpg";

const About = () => (
  <main className="pb-16 md:pb-0">
    {/* Hero */}
    <section className="relative py-20 overflow-hidden">
      <div className="absolute inset-0">
        <img src={herbsImg} alt="Ayurvedic herbs" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-hero" />
      </div>
      <div className="container relative z-10 text-center">
        <motion.h1
          className="text-4xl md:text-5xl font-serif font-bold text-primary-foreground mb-4"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        >
          About Balsagar Ayurveda
        </motion.h1>
        <p className="text-primary-foreground/80 max-w-xl mx-auto text-lg">
          Where ancient Ayurvedic wisdom meets modern scientific understanding
        </p>
      </div>
    </section>

    <section className="py-8"><div className="container"><TrustBadges /></div></section>

    {/* Doctor Story */}
    <section className="py-20">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.img
            src={doctorImg}
            alt="Dr. Nitul Panwar"
            className="rounded-2xl shadow-warm max-w-md mx-auto w-full aspect-[3/4] object-cover"
            initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          />
          <div>
            <SectionHeading badge="Our Founder" title="Dr. Nitul Panwar" center={false} />
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Dr. Nitul Panwar founded Balsagar Ayurveda with a singular vision: to bring scientific 
                rigor to the ancient healing science of Ayurveda. With expertise spanning traditional 
                Ayurvedic medicine, biology, and histological sciences, he bridges the gap between 
                classical wisdom and modern understanding.
              </p>
              <p>
                His clinical approach begins with understanding each patient's unique Prakriti 
                (constitution) and identifying the root cause of their condition, rather than simply 
                managing symptoms. This methodology has helped hundreds of patients achieve lasting 
                health improvements.
              </p>
              <p>
                Dr. Panwar is also a pioneer in integrating <strong>Naad Siddhanta</strong> (Sound-based healing) 
                into clinical Ayurvedic practice, offering a truly holistic approach to wellness.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Mission */}
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container text-center max-w-3xl">
        <SectionHeading badge="Our Mission" title="Healing from the Root" />
        <p className="text-primary-foreground/80 text-lg leading-relaxed mb-8">
          At Balsagar Ayurveda, we believe that true healing comes from addressing the root cause 
          of disease, not masking symptoms. Our mission is to make scientific Ayurveda accessible 
          to everyone, empowering patients with knowledge and personalized care that leads to 
          lasting health and vitality.
        </p>
        <Link to="/contact">
          <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2">
            Start Your Healing Journey <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>
    </section>

    {/* Approach */}
    <section className="py-20 bg-gradient-warm">
      <div className="container">
        <SectionHeading
          badge="Our Approach"
          title="How We Heal"
          subtitle="A systematic, science-backed approach to Ayurvedic treatment"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {[
            { step: "01", title: "Diagnosis", desc: "Deep Prakriti analysis, pulse diagnosis, and modern diagnostic integration to understand your unique constitution." },
            { step: "02", title: "Treatment Plan", desc: "Customized protocol combining herbal formulations, Panchakarma therapies, diet, and lifestyle modifications." },
            { step: "03", title: "Sustained Healing", desc: "Ongoing support, progress monitoring, and plan adjustments to ensure lasting health transformation." },
          ].map((item, i) => (
            <motion.div
              key={item.step}
              className="text-center p-8 bg-card rounded-2xl shadow-card border border-border"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.15 }}
            >
              <span className="text-4xl font-serif font-bold text-accent">{item.step}</span>
              <h3 className="font-serif text-xl font-semibold mt-4 mb-3">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </main>
);

export default About;
