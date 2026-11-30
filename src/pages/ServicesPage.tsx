import { PageBanner, ProjectCallout } from "../components/PageSections";
import { FaqSection, GuideSection } from "../components/InformationSections";
import { ServicesSection } from "../components/home/ServicesSection";
import { projectStages, serviceQuestions } from "../data/companyGuides";
import { usePageTitle } from "../hooks/usePageTitle";

export default function ServicesPage() {
  usePageTitle("Engineering Services");

  return (
    <>
      <PageBanner
        title="Engineering services"
        image="/images/site/service-directory-banner.webp"
        description="Design, procurement, installation and ongoing support for industrial and commercial projects."
      />
      <ServicesSection expanded />
      <GuideSection title="From inquiry to handover" items={projectStages} ordered />
      <FaqSection title="Choosing the right service" items={serviceQuestions} />
      <ProjectCallout />
    </>
  );
}
