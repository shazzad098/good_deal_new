import { ArrowUpRight } from "lucide-react";
import { GuideSection } from "../components/InformationSections";
import { PageLink } from "../components/PageLink";
import { ProjectCallout } from "../components/PageSections";
import { Hero } from "../components/home/Hero";
import { ServicesSection } from "../components/home/ServicesSection";
import { projectStages } from "../data/companyGuides";
import { sitePages } from "../data/sitePages";
import { usePageTitle } from "../hooks/usePageTitle";

export default function Home() {
  usePageTitle(sitePages.home.title);

  return (
    <>
      <Hero />
      <ServicesSection />
      <section className="section home-overview" aria-labelledby="home-overview-heading">
        <div className="container about-layout" data-reveal>
          <div className="about-image">
            <img src="/images/site/home-overview.webp" alt="Engineers reviewing a drawing in an industrial facility" width="1600" height="900" loading="lazy" decoding="async" />
          </div>
          <div className="about-copy">
            <p className="eyebrow">Based in Dhaka, Bangladesh</p>
            <h2 id="home-overview-heading">One project can span several engineering disciplines.</h2>
            <p>A new factory may need power distribution and fire protection from the start, with room for solar later. For an existing facility, the work might begin with a distribution upgrade, a maintenance review or additional warehouse space.</p>
            <p>Good Deal brings engineering and equipment supply together across these project needs.</p>
            <PageLink to={sitePages.about.path} className="text-link">About Good Deal <ArrowUpRight size={17} aria-hidden="true" /></PageLink>
          </div>
        </div>
      </section>
      <GuideSection title="Starting an engineering project" items={projectStages} ordered />
      <ProjectCallout />
    </>
  );
}
