import { ArrowUpRight } from "lucide-react";
import { PageLink } from "../components/PageLink";
import { FaqSection, PlanningSection } from "../components/InformationSections";
import { PageBanner, ProjectCallout } from "../components/PageSections";
import { agentQuestions } from "../data/companyGuides";
import { references } from "../data/engineeringGuides";
import { usePageTitle } from "../hooks/usePageTitle";

const certificate = "/images/Agents/pcj.jpeg";

export default function AuthorizedAgent() {
  usePageTitle("Authorized Agent");

  return (
    <>
      <PageBanner
        title="Authorized agent"
        description="PCJ Industries Co., Ltd. (Thailand) issued Good Deal a letter of authorization to sell its fire steel doors in Bangladesh."
        image="/images/site/agent-banner.webp"
      />
      <section className="section container agent-layout" aria-labelledby="partner-heading" data-reveal>
        <div>
          <p className="eyebrow">Fire &amp; life safety partner</p>
          <h2 id="partner-heading">PCJ Industries Co., Ltd.</h2>
          <p>The authorization letter is dated December 20, 2024. It covers the sale of PCJ Industries fire steel doors in Bangladesh.</p>
          <PageLink className="text-link" to="/fire-life-safety-solutions">Explore fire and life safety <ArrowUpRight size={17} aria-hidden="true" /></PageLink>
        </div>
        <a className="certificate-link" href={certificate} target="_blank" rel="noopener noreferrer" aria-label="View the PCJ authorization certificate in a new tab">
          <figure className="certificate">
            <img src={certificate} alt="PCJ Industries authorization certificate issued to Good Deal" width="720" height="860" />
            <figcaption>View full certificate <ArrowUpRight size={16} aria-hidden="true" /></figcaption>
          </figure>
        </a>
      </section>
      <PlanningSection
        application="Fire door quotations start with the openings that need to be protected. Use the approved door schedule to identify each opening, its dimensions and the assembly requirements set by the project’s fire strategy."
        inputs={[
          "Door opening references, sizes and quantities",
          "Required rating and door swing or handing",
          "Frame, glazing and hardware requirements",
          "Delivery location, timeline and whether fitting is in scope",
        ]}
      />
      <FaqSection title="Fire door questions" items={agentQuestions} references={[references.fireDoors]} />
      <ProjectCallout />
    </>
  );
}
