import type { Metadata } from "next";
import { FormationAboutMissionSection } from "@/components/sections/formation/formation-about-mission-section";
import { FormationFaqSection } from "@/components/sections/formation/formation-faq-section";
import { FormationFinalCtaSection } from "@/components/sections/formation/formation-final-cta-section";
import { FormationHeroSection } from "@/components/sections/formation/formation-hero-section";
import { FormationIndustriesSection } from "@/components/sections/formation/formation-industries-section";
import { FormationIntroVisionSection } from "@/components/sections/formation/formation-intro-vision-section";
import { FormationProcessSection } from "@/components/sections/formation/formation-process-section";
import { FormationServicesSection } from "@/components/sections/formation/formation-services-section";
import { FormationTestimonialsSection } from "@/components/sections/formation/formation-testimonials-section";
import { FormationVision2030Section } from "@/components/sections/formation/formation-vision-2030-section";
import { FormationWhyUsSection } from "@/components/sections/formation/formation-why-us-section";
import { PageTransition } from "@/components/ui/page-transition";
import { getDepartmentById } from "@/config/departments";
import { siteConfig } from "@/config/site";
import { getFormationHomeData } from "@/content/formation/formation-home-content";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Saudi Arabia Company Formation & MISA License — Paradise Formations",
  description:
    "Start a company in Saudi Arabia with 100% foreign ownership. Paradise Formations handles MISA licenses, CR registration, PRO, banking, and corporate compliance from Madinah across KSA.",
  canonicalPath: "/formation",
  keywords: [
    "company formation Saudi Arabia",
    "business setup in Saudi Arabia",
    "MISA license Saudi Arabia",
    "CR registration Saudi Arabia",
    "100% foreign ownership Saudi Arabia",
    "Pakistani business setup Saudi Arabia",
    "Paradise Formations",
  ],
});

export default function FormationHomePage() {
  const department = getDepartmentById("formation");
  const data = getFormationHomeData();

  const structuredData = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.brandName, path: "/" },
      { name: department.name, path: department.href },
    ]),
    buildServiceJsonLd({
      name: department.name,
      description: data.hero.paragraph,
      areaServed: siteConfig.marketLabel,
      path: department.href,
    }),
    buildFaqJsonLd(data.faq.items),
  ]).replace(/</g, "\\u003c");

  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />
      <FormationHeroSection hero={data.hero} />
      <FormationAboutMissionSection data={data.aboutMission} />
      <FormationIntroVisionSection data={data.introVision} />
      <FormationServicesSection data={data.services} />
      <FormationProcessSection data={data.process} />
      <FormationIndustriesSection data={data.industries} />
      <FormationWhyUsSection data={data.whyChooseUs} />
      <FormationVision2030Section data={data.vision2030} />
      <FormationTestimonialsSection data={data.testimonials} />
      <FormationFaqSection data={data.faq} />
      <FormationFinalCtaSection data={data.finalCta} />
    </PageTransition>
  );
}
