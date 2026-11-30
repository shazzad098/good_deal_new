import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { useParams } from "react-router-dom";
import { FaqSection, GuideSection, PlanningSection } from "../components/InformationSections";
import { PageLink } from "../components/PageLink";
import { PageBanner, ProjectCallout } from "../components/PageSections";
import { constructionService, type SolutionCategory } from "../data/solutionCategories";
import { engineeringGuides } from "../data/engineeringGuides";
import { usePageTitle } from "../hooks/usePageTitle";

function inquiryLink(service: string, topic?: string) {
  const query = new URLSearchParams({ service });
  if (topic) query.set("topic", topic);
  return `/contact?${query}`;
}

export function SolutionsPage({ category }: { category: SolutionCategory }) {
  const { service, products } = category;
  const guide = engineeringGuides[service.icon];
  usePageTitle(service.title);

  return (
    <>
      <PageBanner title={service.title} description={service.description} image={service.bannerImage} backTo="/services" />
      <section className="section container" aria-labelledby="solutions-heading">
        <div className="information-heading" data-reveal>
          <h2 id="solutions-heading">Explore solutions</h2>
          <p>{guide.intro}</p>
        </div>
        <div className="solution-grid">
          {products.map((product) => (
            <article key={product.id} className="solution-card" data-reveal>
              <PageLink to={`${service.path}/${product.id}`}>
                <div className="solution-image">
                  <img src={product.thumbnail} alt="" loading="lazy" decoding="async" />
                </div>
                <div className="solution-card-body">
                  <h3>{product.title}</h3>
                  <p>{product.description}</p>
                  <span className="solution-card-action">View solution <ArrowUpRight size={16} aria-hidden="true" /></span>
                </div>
              </PageLink>
            </article>
          ))}
        </div>
      </section>
      <GuideSection title={guide.title} items={guide.items} />
      <FaqSection items={guide.questions} references={guide.references} />
      <ProjectCallout inquiry={inquiryLink(service.path)} />
    </>
  );
}

function DetailList({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="detail-list">
      <h2>{title}</h2>
      <ul>
        {items.map((item) => <li key={item}><Check size={17} aria-hidden="true" /> <span>{item}</span></li>)}
      </ul>
    </section>
  );
}

export function SolutionDetail({ category }: { category: SolutionCategory }) {
  const { id } = useParams();
  const { service, products } = category;
  const product = products.find((entry) => String(entry.id) === id);
  usePageTitle(product?.title ?? "Solution not found");

  if (!product) {
    return <MissingPage title="Solution not found" backTo={service.path} backLabel={service.title} />;
  }

  const inquiry = inquiryLink(service.path, product.title);
  const related = products.filter((entry) => entry.id !== product.id).slice(0, 3);

  return (
    <>
      <div className="section container detail-page">
        <PageLink className="back-link" to={service.path}><ArrowLeft size={16} aria-hidden="true" /> {service.title}</PageLink>
        <div className="detail-intro">
          <div>
            <h1>{product.title}</h1>
            <p>{product.longDescription}</p>
            <PageLink to={inquiry} className="button button-dark">
              Inquire about this solution <ArrowUpRight size={17} aria-hidden="true" />
            </PageLink>
          </div>
          <div className="detail-image">
            <img src={product.detailImage} alt="" fetchPriority="high" />
          </div>
        </div>
        <div className="detail-grid" data-reveal>
          <DetailList title="Key features" items={product.features} />
          <DetailList title="Benefits" items={product.benefits} />
        </div>
      </div>
      {product.planning && <PlanningSection {...product.planning} />}
      <section className="section container related-section" aria-labelledby="related-heading" data-reveal>
        <div className="section-heading">
          <h2 id="related-heading">Related solutions</h2>
          <PageLink to={service.path} className="text-link">View all solutions <ArrowUpRight size={17} aria-hidden="true" /></PageLink>
        </div>
        <ul className="related-list">
          {related.map((entry) => (
            <li key={entry.id}>
              <PageLink to={`${service.path}/${entry.id}`}>
                <span><strong>{entry.title}</strong><span>{entry.description}</span></span>
                <ArrowUpRight size={20} aria-hidden="true" />
              </PageLink>
            </li>
          ))}
        </ul>
      </section>
      <ProjectCallout inquiry={inquiry} />
    </>
  );
}

export function ConstructionPage() {
  const guide = engineeringGuides.construction;
  usePageTitle(constructionService.title);

  return (
    <>
      <PageBanner title={constructionService.title} description={constructionService.description} image={constructionService.bannerImage} backTo="/services" />
      <section className="section container" aria-labelledby="construction-heading">
        <div className="information-heading">
          <h2 id="construction-heading">Construction capabilities</h2>
          <p>{guide.intro}</p>
        </div>
        <div className="detail-grid">
          <DetailList title="Industrial structures" items={["Heavy-duty factory sheds", "Warehouses", "Specialized machinery foundations"]} />
          <DetailList title="Project services" items={["Soil analysis and site planning", "Architectural and structural planning", "Project management and structural reinforcement"]} />
        </div>
      </section>
      <GuideSection title={guide.title} items={guide.items} ordered />
      <FaqSection items={guide.questions} references={guide.references} />
      <ProjectCallout inquiry={inquiryLink(constructionService.path)} />
    </>
  );
}

function MissingPage({ title, backTo, backLabel }: { title: string; backTo: string; backLabel: string }) {
  return (
    <section className="section container missing-page">
      <p className="eyebrow">404</p>
      <h1>{title}</h1>
      <p>Check the address or choose a link below to keep browsing.</p>
      <div className="button-row">
        <PageLink className="button button-dark" to={backTo}><ArrowLeft size={17} aria-hidden="true" /> {backLabel}</PageLink>
        <PageLink className="text-link" to="/">Good Deal home <ArrowUpRight size={16} aria-hidden="true" /></PageLink>
      </div>
    </section>
  );
}

export function NotFoundPage() {
  usePageTitle("Page not found");
  return <MissingPage title="Page not found" backTo="/services" backLabel="Browse services" />;
}
