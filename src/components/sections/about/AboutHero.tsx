import heroImage from "@/assets/images/about.jpeg";

export function AboutHero() {
  return (
    <section className="relative isolate min-h-[480px] overflow-hidden bg-navy-950 md:min-h-[540px]">
      <img
        src={heroImage}
        alt="MF Ventures team on site"
        className="animate-hero-kenburns absolute inset-0 h-full w-full object-cover opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950/35 via-navy-950/60 to-navy-950/85" />

      {/* Ambient glow accents — purely decorative, clipped by the section's overflow-hidden. */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-float-slow absolute -top-20 -left-16 h-72 w-72 rounded-full bg-brand-blue/25 blur-3xl" />
        <div className="animate-float-slow absolute -right-16 -bottom-20 h-72 w-72 rounded-full bg-brand-blue/20 blur-3xl [animation-delay:2.5s]" />
      </div>

      <div className="relative mx-auto flex min-h-[480px] w-full max-w-(--container-page) flex-col justify-center px-6 pt-32 pb-20 md:min-h-[540px] md:pt-40 md:pb-24 lg:px-8">
        <p className="animate-fade-up text-xs font-semibold tracking-[0.2em] text-orange-500 uppercase opacity-0 [animation-delay:100ms]">
          About MF Ventures
        </p>
        <h1 className="animate-fade-up mt-4 max-w-3xl text-3xl leading-tight font-extrabold text-white opacity-0 [animation-delay:250ms] md:text-5xl">
          Your trusted partner in engineering, procurement and operational
          solutions
        </h1>
        <p className="animate-fade-up mt-6 max-w-2xl text-sm leading-relaxed text-white/85 opacity-0 [animation-delay:450ms] md:text-base">
          At MF Ventures, we bring together engineering expertise, strategic
          procurement and project coordination to support the evolving demands
          of the oil and gas industry — working closely with clients to identify
          their needs, coordinate the right resources, and deliver dependable
          support from sourcing critical equipment to on-site execution.{" "}
          <span className="font-semibold text-white">
            Your requirements deserve more than a response — they deserve the
            right solution.
          </span>
        </p>
      </div>
    </section>
  );
}
