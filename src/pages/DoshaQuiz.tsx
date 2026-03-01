import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Leaf, Flame, Droplets } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const questions = [
  {
    q: "How would you describe your body frame?",
    options: [
      { label: "Thin & light", dosha: "vata" },
      { label: "Medium & athletic", dosha: "pitta" },
      { label: "Broad & sturdy", dosha: "kapha" },
    ],
  },
  {
    q: "How is your digestion?",
    options: [
      { label: "Irregular — sometimes good, sometimes not", dosha: "vata" },
      { label: "Strong — I get hungry easily", dosha: "pitta" },
      { label: "Slow but steady", dosha: "kapha" },
    ],
  },
  {
    q: "How do you handle stress?",
    options: [
      { label: "I get anxious and worried", dosha: "vata" },
      { label: "I get irritated or frustrated", dosha: "pitta" },
      { label: "I withdraw and become quiet", dosha: "kapha" },
    ],
  },
  {
    q: "How is your sleep pattern?",
    options: [
      { label: "Light sleeper, wake up easily", dosha: "vata" },
      { label: "Moderate — I sleep well but not too long", dosha: "pitta" },
      { label: "Deep & long — hard to wake up", dosha: "kapha" },
    ],
  },
  {
    q: "What best describes your skin?",
    options: [
      { label: "Dry and rough", dosha: "vata" },
      { label: "Warm, oily, or sensitive", dosha: "pitta" },
      { label: "Smooth, soft, and moist", dosha: "kapha" },
    ],
  },
];

const doshaInfo = {
  vata: {
    icon: Leaf,
    title: "Vata Dosha",
    color: "text-primary",
    desc: "You have a Vata-dominant constitution. Vata governs movement and is associated with creativity, flexibility, and quick thinking. When balanced, you're energetic and lively. Imbalance may cause anxiety, dry skin, and digestive irregularity.",
    tip: "Focus on warm, grounding foods, regular routines, and calming practices.",
  },
  pitta: {
    icon: Flame,
    title: "Pitta Dosha",
    color: "text-accent",
    desc: "You have a Pitta-dominant constitution. Pitta governs transformation and is associated with intelligence, ambition, and strong digestion. When balanced, you're focused and driven. Imbalance may cause inflammation, irritability, and acidity.",
    tip: "Favor cooling foods, moderate exercise, and stress-management techniques.",
  },
  kapha: {
    icon: Droplets,
    title: "Kapha Dosha",
    color: "text-green-light",
    desc: "You have a Kapha-dominant constitution. Kapha governs structure and stability, associated with endurance, calmness, and loyalty. When balanced, you're steady and nurturing. Imbalance may cause lethargy, weight gain, and congestion.",
    tip: "Embrace warm, light foods, vigorous exercise, and stimulating activities.",
  },
};

const DoshaQuiz = () => {
  const [step, setStep] = useState<"info" | "quiz" | "result">("info");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [contact, setContact] = useState({ name: "", phone: "", email: "" });
  const [result, setResult] = useState<"vata" | "pitta" | "kapha" | null>(null);

  const handleAnswer = async (dosha: string) => {
    const newAnswers = [...answers, dosha];
    setAnswers(newAnswers);
    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      // Calculate result
      const counts = { vata: 0, pitta: 0, kapha: 0 };
      newAnswers.forEach((a) => counts[a as keyof typeof counts]++);
      const dominant = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0] as "vata" | "pitta" | "kapha";
      setResult(dominant);
      setStep("result");

      // Save to database
      try {
        await supabase.from("dosha_quiz_leads").insert({
          name: contact.name.trim(),
          phone: contact.phone.trim(),
          email: contact.email.trim() || null,
          dosha_result: dominant,
          answers: newAnswers,
        });
      } catch {
        // Silent fail - don't block the user experience
      }
    }
  };

  const handleInfoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact.name.trim() || !contact.phone.trim()) {
      toast.error("Please enter your name and phone number");
      return;
    }
    setStep("quiz");
  };

  const info = result ? doshaInfo[result] : null;

  return (
    <main className="pb-16 md:pb-0">
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container text-center">
          <motion.h1
            className="text-4xl md:text-5xl font-serif font-bold mb-4"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          >
            Discover Your Dosha
          </motion.h1>
          <p className="text-primary-foreground/80 max-w-xl mx-auto text-lg">
            Find your Ayurvedic body type and get personalized health insights
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container max-w-xl">
          <AnimatePresence mode="wait">
            {step === "info" && (
              <motion.div key="info" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                <div className="bg-card p-8 rounded-2xl shadow-warm border border-border">
                  <h2 className="font-serif text-2xl font-bold mb-2">Let's Get Started</h2>
                  <p className="text-muted-foreground mb-6 text-sm">Enter your details to take the Dosha quiz and receive personalized recommendations.</p>
                  <form onSubmit={handleInfoSubmit} className="space-y-4">
                    <Input placeholder="Your Name *" value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} maxLength={100} required />
                    <Input placeholder="Phone Number *" type="tel" value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} maxLength={15} required />
                    <Input placeholder="Email (optional)" type="email" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} maxLength={255} />
                    <Button type="submit" className="w-full gap-2">
                      Start Quiz <ArrowRight className="w-4 h-4" />
                    </Button>
                  </form>
                </div>
              </motion.div>
            )}

            {step === "quiz" && (
              <motion.div key={`q-${current}`} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
                <div className="bg-card p-8 rounded-2xl shadow-warm border border-border">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-sm text-muted-foreground">Question {current + 1} of {questions.length}</span>
                    <div className="flex gap-1">
                      {questions.map((_, i) => (
                        <div key={i} className={`w-8 h-1.5 rounded-full ${i <= current ? "bg-primary" : "bg-muted"}`} />
                      ))}
                    </div>
                  </div>
                  <h3 className="font-serif text-xl font-semibold mb-6">{questions[current].q}</h3>
                  <div className="space-y-3">
                    {questions[current].options.map((opt) => (
                      <button
                        key={opt.label}
                        onClick={() => handleAnswer(opt.dosha)}
                        className="w-full text-left p-4 rounded-xl border border-border bg-background hover:bg-secondary hover:border-primary/30 transition-all text-sm"
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  {current > 0 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="mt-4 gap-1"
                      onClick={() => { setCurrent(current - 1); setAnswers(answers.slice(0, -1)); }}
                    >
                      <ArrowLeft className="w-3 h-3" /> Back
                    </Button>
                  )}
                </div>
              </motion.div>
            )}

            {step === "result" && info && (
              <motion.div key="result" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
                <div className="bg-card p-8 rounded-2xl shadow-warm border border-border text-center">
                  <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6">
                    <info.icon className={`w-10 h-10 ${info.color}`} />
                  </div>
                  <h2 className="font-serif text-3xl font-bold mb-2">Your Dosha: {info.title}</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">{info.desc}</p>
                  <div className="bg-secondary p-4 rounded-xl mb-8">
                    <p className="text-sm font-medium text-secondary-foreground">💡 Tip: {info.tip}</p>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    Want a detailed Prakriti analysis and personalized treatment plan?
                  </p>
                  <Link to="/contact">
                    <Button size="lg" className="gap-2">
                      Book Personalized Consultation <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </main>
  );
};

export default DoshaQuiz;
