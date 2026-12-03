import heroImage from "@/assets/images/about-hero.jpeg";

export function AboutHero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950">
      <img
        src={heroImage}
        alt="MF Ventures team on site"
        className="animate-hero-kenburns absolute inset-0 h-full w-full object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950/50 via-navy-950/85 to-navy-950" />

      {/* Ambient glow accents — purely decorative, clipped by the section's overflow-hidden. */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-float-slow absolute -top-20 -left-16 h-72 w-72 rounded-full bg-brand-blue/25 blur-3xl" />
        <div className="animate-float-slow absolute -right-16 -bottom-20 h-72 w-72 rounded-full bg-brand-blue/20 blur-3xl [animation-delay:2.5s]" />
      </div>

      <div className="relative mx-auto w-full max-w-(--container-page) px-6 pt-32 pb-20 md:pt-40 md:pb-24 lg:px-8">
        <p className="animate-fade-up text-xs font-semibold tracking-[0.2em] text-white/60 uppercase opacity-0 [animation-delay:100ms]">
          About MF Ventures
        </p>
        <h1 className="animate-fade-up mt-4 max-w-2xl text-3xl leading-tight font-extrabold text-white opacity-0 [animation-delay:250ms] md:text-5xl">
          Your trusted partner in engineering, procurement and operational solutions
        </h1>
        <div className="animate-fade-up mt-6 max-w-2xl space-y-4 text-sm leading-relaxed text-white/75 opacity-0 [animation-delay:450ms] md:text-base">
          <p>
            At MF Ventures, we bring together engineering expertise, strategic procurement and effective project
            coordination to support the evolving demands of the oil and gas industry.
          </p>
          <p>
            We believe every successful project begins with understanding the requirement. That's why we work
            closely with our clients to identify their needs, coordinate the right resources and deliver dependable
            support at every stage.
          </p>
          <p>
            From sourcing critical equipment to providing engineering and operational support, we are committed to
            making processes more efficient, projects more seamless and results more achievable.
          </p>
          <p className="font-semibold text-white">
            Your requirements deserve more than a response. They deserve the right solution.
          </p>
        </div>
      </div>
    </section>
  );
}
