import type { ReactNode } from "react";
import { Card, Eyebrow, Reveal, Section } from "@/components/ui";

interface MissionCard {
  icon: ReactNode;
  label: string;
  title: string;
  description: string;
}

const CARDS: MissionCard[] = [
  {
    icon: <TargetIcon />,
    label: "Our Mission",
    title: "Dependable support, from requirement to delivery",
    description:
      "To provide reliable engineering, procurement, and project support that helps oil and gas operations meet their requirements efficiently and effectively.",
  },
  {
    icon: <CompassIcon />,
    label: "Our Vision",
    title: "A trusted name across the energy industry",
    description:
      "To become a trusted engineering and procurement partner, recognised for dependable service, technical capability, and timely delivery across the energy industry.",
  },
];

export function MissionVision() {
  return (
    <Section tone="light">
      <Eyebrow>What Drives Us</Eyebrow>
      <h2 className="mt-4 max-w-xl text-3xl font-extrabold leading-tight text-ink md:text-4xl">
        Mission &amp; Vision
      </h2>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {CARDS.map((card, index) => (
          <Reveal key={card.label} delay={index * 120}>
            <Card className="h-full border-t-4 border-t-brand-blue">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
                {card.icon}
              </span>
              <p className="mt-5 text-xs font-semibold tracking-[0.2em] text-brand-blue uppercase">{card.label}</p>
              <h3 className="mt-2 text-xl font-bold text-ink">{card.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{card.description}</p>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function TargetIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="0.8" fill="currentColor" />
    </svg>
  );
}

function CompassIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M14.8 9.2l-1.4 4-4 1.4 1.4-4 4-1.4z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}
