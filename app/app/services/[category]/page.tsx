import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionTitle, Button } from "../../components/ui";
import { CATEGORIES, getServicesByCategory, getService } from "../../lib/services";

export async function generateStaticParams() {
  return CATEGORIES.map((cat) => ({
    category: cat.key,
  }));
}

export default async function CategoryPage({
  params,
}: {
  params: { category: string };
}) {
  const category = CATEGORIES.find((c) => c.key === params.category);
  const services = getServicesByCategory(params.category as any);

  if (!category) {
    notFound();
  }

  const from = services.length > 0 ? Math.min(...services.map((s) => s.startingPriceNGN)) : 0;

  return (
    <div className="section">
      <div className="container">
        <nav className="mb-8 flex items-center gap-2 text-xs text-7g-500">
          <Link href="/services" className="hover:text-neon transition-colors">
            Services
          </Link>
          <span>/{category.name}</span>
        </nav>

        <SectionTitle
          title={category.name}
          description={category.description}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <Link
              key={s.id}
              href={`/services/${params.category}/${s.id}`}
              className="card-hover p-6 hover:border-neon/50 hover:bg-surface/90 flex flex-col group"
            >
              <div className="flex justify-between items-start mb-3">
                <span className="badge badge-outline">{category.name}</span>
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
          ))}
        </div>
      </div>
    </div>
  );
}
