import { Section } from "@/components/ui";
import logoChevron from "@/assets/images/logo-chevron.svg";
import logoOando from "@/assets/images/oando.png";
import logoNNPC from "@/assets/images/NNPC.png";

const LOGOS = [
  { src: logoChevron, alt: "Chevron" },
  { src: logoOando, alt: "Oando" },
  { src: logoNNPC, alt: "NNPC" },
];

export function TrustedByLogos() {
  return (
    <Section tone="light" padding="sm">
      <p className="text-center text-sm text-muted">Trusted by organizations across the energy industry</p>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-12 gap-y-4 ">
        {LOGOS.map((logo) => (
          <img key={logo.alt} src={logo.src} alt={logo.alt} className="h-9 w-auto object-contain" />
        ))}
      </div>
    </Section>
  );
}
