import { Button, Eyebrow, Section } from "@/components/ui";
import certificateImage from "@/assets/images/certificate-iso-9001.jpg";

const CERTIFICATE_PDF = "/certificates/mf-ventures-iso-9001-2015.pdf";

export function Certifications() {
  return (
    <Section tone="light">
      <Eyebrow>Certifications &amp; Recognition</Eyebrow>
      <h2 className="mt-4 max-w-xl text-3xl font-extrabold leading-tight text-ink md:text-4xl">
        Independently certified, consistently applied
      </h2>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
        Our quality management system is certified to ISO 9001:2015, giving clients a documented standard behind
        every engineering, procurement and project support service we deliver.
      </p>

      <div className="mt-10 flex justify-center">
        <div className="w-full max-w-sm overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-black/5">
          <a href={CERTIFICATE_PDF} target="_blank" rel="noopener noreferrer" className="block">
            <img
              src={certificateImage}
              alt="MF Ventures Services Limited ISO 9001:2015 Certificate of Registration"
              className="w-full border-b border-black/5 object-contain"
            />
          </a>
          <div className="flex flex-col items-center gap-1 p-6 text-center">
            <p className="text-sm font-bold text-ink">ISO 9001:2015</p>
            <p className="text-sm text-muted">Quality Management Systems</p>
            <Button to={CERTIFICATE_PDF} external variant="primary" size="md" className="mt-4">
              View Full Certificate
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
