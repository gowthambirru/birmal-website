interface PageHeroBannerProps {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  children?: React.ReactNode;
  surface?: "sand" | "canvas";
}

export function PageHeroBanner({ eyebrow, title, description, children }: PageHeroBannerProps) {
  return (
    <section className="page-banner bg-brand-pine-deep text-white pt-12 pb-14 sm:py-20">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center space-y-5">
        <div className="intro text-brand-lime text-xs font-extrabold uppercase tracking-[0.16em]">
          {eyebrow}
        </div>
        <h1 className="intro font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.045em] leading-[1.12]">
          {title}
        </h1>
        <p className="intro text-sm sm:text-base text-white/85 leading-relaxed max-w-xl mx-auto">
          {description}
        </p>
        {children && <div className="intro pt-2">{children}</div>}
      </div>
    </section>
  );
}
