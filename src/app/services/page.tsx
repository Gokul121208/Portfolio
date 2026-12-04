import type { Metadata } from "next";
import { PageHero, Container, SectionHead } from "@/components/ui";
import ServiceBook from "@/components/sections/ServiceBook";
import Process from "@/components/sections/Process";
import CTA from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Marketing Services",
  description: "Explore Gokul M’s services for Google Business Profile, social media, video production, paid ads, website development, and WhatsApp follow-ups.",
  alternates: { canonical: `${process.env.NEXT_PUBLIC_SITE_URL ?? "https://gokulm.in"}/services` },
};

export default function Services() {
  return (
    <>
      <PageHero eyebrow="Services" title="Everything your brand needs to be seen and chosen." intro="Explore what’s included in each service, from getting found on Google to following up on enquiries." />
      <Container className="py-8"><ServiceBook /></Container>
      <Container className="py-24">
        <SectionHead eyebrow="How I work" title="A simple, measurable process." />
        <Process />
      </Container>
      <CTA />
    </>
  );
}
