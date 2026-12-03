import type { ReactNode } from "react";
import { Eyebrow, Reveal, Section } from "@/components/ui";

interface Value {
  icon: ReactNode;
  title: string;
  description: string;
}

const VALUES: Value[] = [
  {
    icon: <ShieldIcon />,
    title: "Safety",
    description:
      "We hold safety as non-negotiable, applying sound practices across every site, project and piece of equipment we support.",
  },
  {
    icon: <MedalIcon />,
    title: "Excellence",
    description:
      "We hold our work to a consistent standard, from the first requirement gathered to the last delivery confirmed.",
  },
  {
    icon: <HandshakeIcon />,
    title: "Reliability",
    description:
      "Clients can count on us to follow through — clear communication, realistic timelines, and support that shows up when it's needed.",
  },
  {
    icon: <BoltIcon />,
    title: "Efficiency",
    description:
      "We cut out unnecessary steps and coordinate resources closely, so projects move from requirement to execution without delay.",
  },
];

export function OurValues() {
  return (
    <Section tone="navy">
      <Eyebrow light>Our Values</Eyebrow>
      <h2 className="mt-4 max-w-xl text-3xl font-extrabold leading-tight text-white md:text-4xl">
        What guides how we work
      </h2>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70">
        These are the principles behind every project we take on, regardless of its size or complexity.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {VALUES.map((value, index) => (
          <Reveal key={value.title} delay={index * 100}>
            <div className="h-full rounded-lg border border-white/10 bg-white/5 p-6 transition-colors duration-200 hover:border-brand-blue/50 hover:bg-white/10">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-blue text-white">
                {value.icon}
              </span>
              <h3 className="mt-5 text-lg font-bold text-white">{value.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{value.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function ShieldIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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

function MedalIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="15" r="5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9.5 11L7 4h2.5l2.5 6" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M14.5 11L17 4h-2.5l-2.5 6" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M10.3 16.8l1.7-1 1.7 1-.4-1.9 1.4-1.3-1.9-.2-.8-1.8-.8 1.8-1.9.2 1.4 1.3-.4 1.9z" fill="currentColor" />
    </svg>
  );
}

function HandshakeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M2 12l4-4 4 2 3-3 3 3 1-1 5 5-3 3-1-1-2 2-3-1-3 1-4-4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path d="M9 11l4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function BoltIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M13 3L5 13h5l-1 8 8-10h-5l1-8z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}
