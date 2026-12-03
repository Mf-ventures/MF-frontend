import {
  AboutHero,
  Approach,
  Certifications,
  MeetFounder,
  MissionVision,
  OurValues,
  WhoWeAreAbout,
} from "@/components/sections/about";

export default function About() {
  return (
    <>
      <AboutHero />
      <WhoWeAreAbout />
      <MissionVision />
      <OurValues />
      <Certifications />
      <Approach />
      <MeetFounder />
    </>
  );
}
