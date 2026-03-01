import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

interface ConsultationFormProps {
  compact?: boolean;
  source?: string;
}

const ConsultationForm = ({ compact = false, source = "website" }: ConsultationFormProps) => {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "", date: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast.error("Please fill in your name and phone number");
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.from("consultation_leads").insert({
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim() || null,
        preferred_date: form.date || null,
        message: form.message.trim() || null,
        source,
      });

      if (error) throw error;
      toast.success("Thank you! We'll contact you shortly to confirm your consultation.");
      setForm({ name: "", phone: "", email: "", message: "", date: "" });
    } catch {
      toast.error("Something went wrong. Please try calling us directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className={compact ? "space-y-3" : "grid grid-cols-1 md:grid-cols-2 gap-4"}>
        <Input
          placeholder="Your Name *"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          maxLength={100}
          required
        />
        <Input
          placeholder="Phone Number *"
          type="tel"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          maxLength={15}
          required
        />
        {!compact && (
          <>
            <Input
              placeholder="Email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              maxLength={255}
            />
            <Input
              placeholder="Preferred Date"
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
          </>
        )}
      </div>
      {!compact && (
        <Textarea
          placeholder="Describe your health concern..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          maxLength={1000}
          rows={4}
        />
      )}
      <Button type="submit" className="w-full" size={compact ? "default" : "lg"} disabled={loading}>
        {loading ? "Submitting..." : "Book Free Consultation"}
      </Button>
    </form>
  );
};

export default ConsultationForm;
