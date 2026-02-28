/**
 * Services – cards with gradient and icon. Title, description, icon only. No subpage links.
 */

import { Sun, ShowerHead, AlertTriangle, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { client } from "../../client.config";

const iconMap: Record<string, LucideIcon> = {
  heat: Sun,
  shower: ShowerHead,
  emergency: AlertTriangle,
  wrench: Wrench,
};

function ServiceIcon({ name }: { name: string }) {
  const Icon = iconMap[name] ?? Wrench;
  return <Icon className="h-7 w-7" strokeWidth={1.5} />;
}

export function Services() {
  return (
    <section id="tjanster" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-center text-sm font-semibold uppercase tracking-widest text-zinc-700">
          Vad vi erbjuder
        </h2>
        <h3 className="mt-3 text-center text-3xl font-medium tracking-tight text-zinc-900 sm:text-4xl">
          Våra tjänster
        </h3>
        <p className="mx-auto mt-4 max-w-xl text-center text-zinc-600">
          Vi erbjuder ett brett utbud av tjänster för hem och fastighet.
        </p>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {client.services.map((service) => (
            <div
              key={service.title}
              className="group overflow-hidden rounded-lg border border-zinc-100 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <div
                  className="absolute inset-0 transition-transform duration-300 group-hover:scale-105"
                  style={{
                    background: `linear-gradient(135deg, ${client.brand.primaryColor} 0%, #16213e 50%, ${client.brand.accentColor}55 100%)`,
                  }}
                />
                <div className="absolute top-3 left-3 flex h-10 w-10 items-center justify-center rounded-md bg-white/90 text-[var(--accent)] shadow-sm backdrop-blur-sm">
                  <ServiceIcon name={service.icon} />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-medium text-zinc-900">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
