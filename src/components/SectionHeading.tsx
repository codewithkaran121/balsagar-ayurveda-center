interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}

const SectionHeading = ({ badge, title, subtitle, center = true }: SectionHeadingProps) => (
  <div className={`mb-12 ${center ? "text-center" : ""}`}>
    {badge && (
      <span className="inline-block bg-secondary text-secondary-foreground text-xs font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wider uppercase">
        {badge}
      </span>
    )}
    <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">{title}</h2>
    {subtitle && (
      <p className="mt-4 text-muted-foreground max-w-2xl leading-relaxed mx-auto">{subtitle}</p>
    )}
  </div>
);

export default SectionHeading;
