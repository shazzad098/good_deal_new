import { FaqSection, GuideSection, PlanningSection } from "../components/InformationSections";
import { PageBanner, ProjectCallout } from "../components/PageSections";
import { AboutSection } from "../components/home/AboutSection";
import { AdvantagesSection } from "../components/home/AdvantagesSection";
import { ContactSection } from "../components/home/ContactSection";
import { aboutCapabilities, contactQuestions, procurementSteps } from "../data/companyGuides";
import { sitePages } from "../data/sitePages";
import { usePageTitle } from "../hooks/usePageTitle";

export function AboutPage() {
  usePageTitle(sitePages.about.title);
  return (
    <>
      <PageBanner
        title="About Good Deal"
        description="An engineering and equipment supply firm in Dhaka, serving industrial and commercial projects in Bangladesh."
        image="/images/site/about-banner.webp"
      />
      <AboutSection />
      <GuideSection
        title="How engineering and supply fit together"
        intro="Equipment choices affect installation, ongoing operation and maintenance. These are the connections an owner can address when defining the scope."
        items={aboutCapabilities}
      />
      <ProjectCallout />
    </>
  );
}

export function AdvantagesPage() {
  usePageTitle(sitePages.advantages.title);
  return (
    <>
      <PageBanner
        title="Why Good Deal"
        description="Engineering, equipment sourcing and after-installation support for facilities that need a coordinated project scope."
        image="/images/site/why-us-banner.webp"
      />
      <AdvantagesSection />
      <GuideSection
        title="How to compare an engineering proposal"
        intro="Use these checkpoints to compare scope, equipment and handover responsibilities before you make a decision."
        items={procurementSteps}
        ordered
      />
      <ProjectCallout />
    </>
  );
}

export function ContactPage() {
  usePageTitle(sitePages.contact.title);
  return (
    <>
      <ContactSection />
      <PlanningSection
        application="A short project brief helps identify the right service and the next discussion. If you are upgrading an existing facility, describe the work already in place and whether operations need to continue during the change."
        inputs={[
          "Site location and whether the project is new or a retrofit",
          "Required service, equipment or scope of work",
          "Target date and any access or shutdown restrictions",
          "Drawings, equipment schedules or recent utility bills where relevant",
        ]}
      />
      <FaqSection title="Questions before you contact us" items={contactQuestions} />
    </>
  );
}
