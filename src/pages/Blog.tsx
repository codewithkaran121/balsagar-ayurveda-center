import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import herbsImg from "@/assets/herbs-banner.jpg";
import clinicImg from "@/assets/hero-clinic.jpg";
import panchakarmaImg from "@/assets/panchakarma.jpg";

const articles = [
  {
    title: "Understanding Ayurveda Through Modern Science",
    excerpt: "How biological sciences validate ancient Ayurvedic principles — a deep dive into the science behind holistic healing.",
    image: herbsImg,
    category: "Ayurveda Science",
    readTime: "8 min",
  },
  {
    title: "Root-Cause Healing: Why Symptom Suppression Fails",
    excerpt: "Learn why treating symptoms alone leads to recurring health issues, and how Ayurveda addresses the fundamental imbalance.",
    image: clinicImg,
    category: "Healing Philosophy",
    readTime: "6 min",
  },
  {
    title: "The Complete Guide to Panchakarma Detox",
    excerpt: "Everything you need to know about the five-fold purification therapy that has transformed lives for thousands of years.",
    image: panchakarmaImg,
    category: "Treatments",
    readTime: "10 min",
  },
  {
    title: "Managing Diabetes Naturally with Ayurveda",
    excerpt: "Evidence-based Ayurvedic approaches to blood sugar regulation, dietary modifications, and herbal interventions.",
    image: herbsImg,
    category: "Lifestyle Disorders",
    readTime: "7 min",
  },
  {
    title: "Naad Siddhanta: The Science of Sound Healing",
    excerpt: "Discover how specific sound frequencies can harmonize your nervous system and promote deep healing.",
    image: clinicImg,
    category: "Sound Therapy",
    readTime: "5 min",
  },
  {
    title: "Daily Ayurvedic Routines for Optimal Health",
    excerpt: "Simple, practical lifestyle modifications rooted in Ayurveda that you can start implementing today.",
    image: panchakarmaImg,
    category: "Lifestyle Tips",
    readTime: "4 min",
  },
];

const Blog = () => (
  <main className="pb-16 md:pb-0">
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container text-center">
        <motion.h1
          className="text-4xl md:text-5xl font-serif font-bold mb-4"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        >
          Knowledge Hub
        </motion.h1>
        <p className="text-primary-foreground/80 max-w-xl mx-auto text-lg">
          Educational resources on scientific Ayurveda, healing, and holistic wellness
        </p>
      </div>
    </section>

    <section className="py-20">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((a, i) => (
            <motion.article
              key={a.title}
              className="bg-card rounded-2xl shadow-card border border-border overflow-hidden group hover:shadow-warm transition-shadow"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08 }}
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={a.image}
                  alt={a.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-secondary text-secondary-foreground text-xs font-medium px-3 py-1 rounded-full">
                    {a.category}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" /> {a.readTime}
                  </span>
                </div>
                <h3 className="font-serif text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                  {a.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{a.excerpt}</p>
                <Button variant="ghost" size="sm" className="gap-1 px-0 text-primary hover:text-primary/80">
                  Read More <ArrowRight className="w-3 h-3" />
                </Button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  </main>
);

export default Blog;
