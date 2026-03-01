import { ShieldCheck, UserCheck, Leaf, HeartPulse } from "lucide-react";

const badges = [
  { icon: ShieldCheck, label: "Doctor-Led Clinic" },
  { icon: UserCheck, label: "Personalized Care" },
  { icon: Leaf, label: "100% Natural" },
  { icon: HeartPulse, label: "Root-Cause Healing" },
];

const TrustBadges = () => (
  <div className="flex flex-wrap justify-center gap-4 md:gap-8">
    {badges.map((b) => (
      <div key={b.label} className="flex items-center gap-2 bg-card px-4 py-2 rounded-full shadow-card border border-border">
        <b.icon className="w-4 h-4 text-primary" />
        <span className="text-xs font-medium text-foreground">{b.label}</span>
      </div>
    ))}
  </div>
);

export default TrustBadges;
