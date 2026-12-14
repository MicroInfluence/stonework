import Image from "next/image";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  image?: string;
  imageAlt?: string;
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
}: PageHeaderProps) {
  return (
    <section className="bg-canvas pt-5 pb-6 lg:pt-6 lg:pb-8">
      <div className="container-site">
        <div className="overflow-hidden rounded-[28px] border border-hairline/70 bg-surface p-8 sm:p-11 lg:p-14">
          {image ? (
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="space-y-4 lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze-deep">
                  {eyebrow}
                </p>
                <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl lg:leading-[1.08]">
                  {title}
                </h1>
                <p className="max-w-xl text-base leading-relaxed text-slate-body sm:text-lg">
                  {subtitle}
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] bg-surface-alt">
                  <Image
                    src={image}
                    alt={imageAlt || title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="max-w-3xl space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze-deep">
                {eyebrow}
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl lg:leading-[1.08]">
                {title}
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-slate-body sm:text-lg">
                {subtitle}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
