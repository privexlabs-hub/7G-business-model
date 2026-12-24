import Link from "next/link";
import { SectionTitle, Button } from "../components/ui";
import { CATEGORIES, getServicesByCategory } from "../lib/services";

export default function ServicesPage() {
  return (
    <div className="section">
      <SectionTitle
        title="Our services"
        description="Every service includes transparent pricing, disclosed recurring costs, risks, ownership options and a maintenance plan."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-24 lg:mb-32">
        {CATEGORIES.map((cat) => {
          const services = getServicesByCategory(cat.key);
          const from = Math.min(...services.map((s) => s.startingPriceNGN));
          return (
            <Link
              key={cat.key}
              href={`/services/${cat.key}`}
              className="card-hover p-8 hover:border-neon/50 hover:bg-surface/90 group"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-10 h-10 rounded-xl bg-neon-bg flex items-center justify-center text-neon font-bold text-lg group-hover:bg-neon group-hover:text-black transition-colors shadow-neon">
                  {cat.name.charAt(0)}
                </span>
                <span className="badge badge-outline ml-auto">{services.length} services</span>
              </div>
              <h3 className="heading-md mb-2">{cat.name}</h3>
              <p className="text-7g-400 text-sm leading-relaxed mb-6">{cat.description}</p>
              <div className="mt-auto pt-4 border-t border-white/10">
                <span className="text-sm font-semibold text-white">From ₦{from.toLocaleString()}</span>
                <span className="text-xs text-7g-500 ml-2">(estimate)</span>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="container">
        <h2 className="heading-md mb-8">All services</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {[...CATEGORIES].flatMap((cat) =>
            getServicesByCategory(cat.key).map((s) => (
              <Link
                key={s.id}
                href={`/services/${cat.key}/${s.id}`}
                className="card-hover p-6 hover:border-neon/50 hover:bg-surface/90 flex flex-col group"
              >
                <div className="flex justify-between items-start mb-3">
                  <span className="badge badge-outline">{cat.name}</span>
                  <span className="text-xs font-bold text-white">₦{s.startingPriceNGN.toLocaleString()}</span>
                </div>
                <h3 className="heading-sm mb-2">{s.name}</h3>
                <p className="text-7g-400 text-sm leading-relaxed mb-4 flex-1">
                  {s.tagline}
                </p>
                <div className="mt-auto pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs text-7g-500">{s.estimatedTimeline}</span>
                  <span className="text-sm font-medium text-neon">View details →</span>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
