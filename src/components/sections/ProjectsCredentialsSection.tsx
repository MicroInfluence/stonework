import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CAPABILITY_SPOTLIGHTS } from "@/data/services";

export function ProjectsCredentialsSection() {
  return (
    <section className="bg-canvas py-10 lg:py-14">
      <div className="container-site">
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {CAPABILITY_SPOTLIGHTS.map((item) => (
            <Link
              key={item.id}
              href={`/services/${item.serviceSlug}`}
              className="group relative flex flex-col overflow-hidden rounded-[28px] border border-hairline/80 bg-surface shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-xl"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-alt">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>

              <div className="flex flex-1 flex-col p-7 pb-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-bronze-deep">
                  {item.category}
                </p>
                <h3 className="mt-2 text-lg font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-body">
                  {item.summary}
                </p>

                <p className="mt-4 pr-12 text-xs font-medium text-slate-muted">
                  {item.highlights.join(" · ")}
                </p>

                <span
                  className="absolute right-6 bottom-6 inline-flex h-10 w-10 items-center justify-center rounded-full bg-obsidian text-gold transition-transform duration-200 group-hover:scale-105"
                  aria-hidden="true"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
