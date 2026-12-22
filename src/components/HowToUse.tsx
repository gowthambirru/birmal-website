import { CardPhoto } from "./CardPhoto";
import { BRAND_CONFIG } from "@/config/brand";

export function HowToUse() {
  return (
    <section id="how-to-use" className="py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          data-reveal
          className="text-center text-3xl sm:text-4xl font-extrabold tracking-tight mb-9"
        >
          How to use Birmal
        </h2>
        <div data-stagger className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BRAND_CONFIG.usageSteps.map((step) => (
            <div
              key={step.step}
              className="group bg-white rounded-3xl border border-brand-border overflow-hidden shadow-soft flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-brand-sand">
                <CardPhoto
                  src={step.image}
                  alt={step.title}
                  width={1200}
                  height={896}
                  sizes="(min-width: 1280px) 387px, (min-width: 1024px) calc(33.33vw - 39px), (min-width: 768px) calc(33.33vw - 34px), (min-width: 640px) calc(100vw - 50px), calc(100vw - 34px)"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-brand-pine text-brand-lime text-xs font-extrabold shadow-sm">
                  Step 0{step.step}
                </span>
              </div>
              <div className="p-6 space-y-2 flex-1">
                <h3 className="text-lg font-extrabold text-brand-pine tracking-tight">
                  {step.shortTitle}
                </h3>
                <p className="text-sm text-brand-pine-muted leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
