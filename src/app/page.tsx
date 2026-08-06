import { HeroBanner } from "@/components/layout/hero-banner";
import { CompanyIntroduction } from "@/components/home-sections/company-introduction";
import { CoreServices } from "@/components/home-sections/core-services";
import { FeaturedProjects } from "@/components/home-sections/featured-projects";
import { BusinessAreas } from "@/components/home-sections/business-areas";
import { WhyChooseUs } from "@/components/home-sections/why-choose-us";
import { CompanyStatistics } from "@/components/home-sections/company-statistics";
import { ProjectGallery } from "@/components/home-sections/project-gallery";
import { AboutPagesShowcase } from "@/components/home-sections/about-pages-showcase";
import { ContactCTA } from "@/components/home-sections/contact-cta";
import { ContactForm } from "@/components/forms/contact-form";

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroBanner />
      <CompanyIntroduction />
      <CoreServices />
      <FeaturedProjects />
      <BusinessAreas />
      <WhyChooseUs />
      <CompanyStatistics />
      <ProjectGallery />
      <AboutPagesShowcase />
      <ContactCTA />
      <ContactForm />
    </main>
  );
}
