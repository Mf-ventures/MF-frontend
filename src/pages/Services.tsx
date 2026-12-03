import type { ReactNode } from "react";
import { Button, Card, Eyebrow, Reveal, Section } from "@/components/ui";
import engineeringPhoto from "@/assets/images/service-engineering.jpeg";
import securityPhoto from "@/assets/images/service-project.jpeg";
import procurementPhoto from "@/assets/images/service-procurement.jpeg";
import heroPhoto from "@/assets/images/hero-worker.jpeg";

interface ServiceLine {
  photo: string;
  icon: ReactNode;
  title: string;
  description: string;
  href: string;
}

const SERVICE_LINES: ServiceLine[] = [
  {
    photo: engineeringPhoto,
    icon: <WrenchIcon />,
    title: "Engineering Support",
    description:
      "Mechanical, electrical, civil, marine and industrial engineering, plus access to heavy equipment for construction, lifting and operational requirements.",
    href: "/services/engineering-support",
  },
  {
    photo: securityPhoto,
    icon: <ShieldIcon />,
    title: "Security Support",
    description:
      "Site and facility security personnel, surveillance and CCTV, vehicle tracking, pipeline monitoring and round-the-clock asset protection.",
    href: "/services/security-support",
  },
  {
    photo: procurementPhoto,
    icon: <SupplyIcon />,
    title: "Procurement Services",
    description:
      "Sourcing and supply of mechanical, electrical, instrumentation, civil and plumbing materials, moving equipment and parts efficiently through procurement.",
    href: "/services/procurement-support",
  },
];

export default function Services() {
  return (
    <>
      <Hero />
      <ServiceLines />
      <CallToAction />
    </>
  );
}

function Hero() {
  return (
    <section className="relative isolate min-h-[420px] overflow-hidden bg-navy-950 md:min-h-[480px]">
      <img
        src={heroPhoto}
        alt="MF Ventures team at work"
        className="animate-hero-kenburns absolute inset-0 h-full w-full object-cover opacity-45"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950/50 via-navy-950/80 to-navy-950" />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-float-slow absolute -top-20 -left-16 h-72 w-72 rounded-full bg-brand-blue/25 blur-3xl" />
        <div className="animate-float-slow absolute -right-16 -bottom-20 h-72 w-72 rounded-full bg-brand-blue/20 blur-3xl [animation-delay:2.5s]" />
      </div>

      <div className="relative mx-auto flex min-h-[420px] w-full max-w-(--container-page) flex-col justify-center px-6 pt-20 md:min-h-[480px] lg:px-8">
        <p className="animate-fade-up text-xs font-semibold tracking-[0.2em] text-white/60 uppercase opacity-0 [animation-delay:100ms]">
          Services
        </p>
        <h1 className="animate-fade-up mt-4 max-w-2xl text-4xl leading-tight font-extrabold text-white opacity-0 [animation-delay:250ms] md:text-5xl">
          Capabilities built for complex industrial operations.
        </h1>
        <p className="animate-fade-up mt-5 max-w-xl text-base leading-relaxed text-white/75 opacity-0 [animation-delay:450ms]">
          Engineering, security and procurement support brought together under one team, so projects keep moving
          without juggling multiple vendors.
        </p>
      </div>
    </section>
  );
}

function ServiceLines() {
  return (
    <Section tone="light">
      <Eyebrow>What We Offer</Eyebrow>
      <h2 className="mt-4 max-w-xl text-3xl font-extrabold leading-tight text-ink md:text-4xl">
        Three service lines, one point of contact.
      </h2>

      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
        {SERVICE_LINES.map((service, index) => (
          <Reveal key={service.href} delay={index * 120}>
            <ServiceLineCard {...service} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function ServiceLineCard({ photo, icon, title, description, href }: ServiceLine) {
  return (
    <Card className="flex h-full flex-col overflow-hidden p-0">
      <img src={photo} alt="" aria-hidden="true" className="h-48 w-full object-cover brightness-90" />
      <div className="flex flex-1 flex-col p-7">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
          {icon}
        </span>
        <h3 className="mt-4 text-lg font-bold text-ink">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{description}</p>
        <Button to={href} variant="primary" className="mt-6 self-start">
          Learn More
        </Button>
      </div>
    </Card>
  );
}

function CallToAction() {
  return (
    <Section tone="navy" className="text-center">
      <Eyebrow light centered>
        Get Started
      </Eyebrow>
      <h2 className="mx-auto mt-4 max-w-xl text-3xl font-extrabold leading-tight text-white md:text-4xl">
        Tell us what the project needs.
      </h2>
      <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-white/70">
        Reach out with your requirements and we'll get back to you with how we can support it.
      </p>
      <div className="mt-8 flex justify-center">
        <Button to="/contact" variant="primary" size="lg">
          Request a Quote
        </Button>
      </div>
    </Section>
  );
}

function WrenchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M14.7 6.3a4 4 0 00-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 005.4-5.4l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3l7 3v6c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6l7-3z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SupplyIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 7l9-4 9 4-9 4-9-4z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M3 7v10l9 4 9-4V7" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M12 11v10" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
