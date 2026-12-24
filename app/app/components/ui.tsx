import Link from "next/link";

export function Button({
  children,
  className = "",
  type = "button",
  disabled,
  onClick,
  asChild = false,
  href,
}: {
  children: React.ReactNode;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
  asChild?: boolean;
  href?: string;
}) {
  if (asChild) {
    return (
      <a href={href || "#"} className={`btn-primary ${className}`}>
        {children}
      </a>
    );
  }
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`btn-primary ${className}`}
    >
      {children}
    </button>
  );
}

export function SectionTitle({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="text-center max-w-4xl mx-auto mb-16 lg:mb-24">
      <span className="badge badge-soft mb-3 inline-block">7G</span>
      <h2 className="heading-lg mb-4">{title}</h2>
      {description && <p className="subtitle">{description}</p>}
    </div>
  );
}

export function FeatureGrid({
  items,
}: {
  items: { title: string; description: string }[];
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item, i) => (
        <div key={i} className="card-hover p-7">
          <h3 className="heading-md mb-2">{item.title}</h3>
          <p className="text-7g-300 leading-relaxed">{item.description}</p>
        </div>
      ))}
    </div>
  );
}

export function PricingCard({
  title,
  price,
  period,
  description,
  features,
  featured = false,
  cta,
}: {
  title: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  featured?: boolean;
  cta: React.ReactNode;
}) {
  return (
    <div className={`flex flex-col rounded-2xl border p-8 shadow-sm transition-all hover:border-neon/50 hover:shadow-neon ${featured ? "border-neon bg-neon-bg relative ring-1 ring-neon" : "border-white/10 bg-surface"}`}>
      {featured && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-lg bg-neon px-3 py-0.5 text-xs font-bold text-black tracking-widest uppercase shadow-neon">
          Most popular
        </span>
      )}
      <h3 className="heading-md mb-2">{title}</h3>
      <div className="flex items-baseline gap-1 mb-1">
        <span className="text-4xl font-bold text-white">{price}</span>
        <span className="text-7g-400">{period}</span>
      </div>
      <p className="text-7g-400 leading-relaxed mb-6">{description}</p>
      <ul className="space-y-3 mb-8 flex-1">
        {features.map((f, i) => (
          <li key={i} className="flex items-start gap-3 text-sm text-7g-300">
            <span className="text-neon font-bold">✓</span>
            {f}
          </li>
        ))}
      </ul>
      <div>{cta}</div>
    </div>
  );
}
