import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PageLink } from "./PageLink";

export function PageBanner({ title, description, image, backTo }: {
  title: string;
  description?: string;
  image: string;
  backTo?: string;
}) {
  return (
    <header className="page-banner">
      <img className="page-banner-image" src={image} alt="" fetchPriority="high" />
      <div className="container page-banner-content">
        {backTo && <PageLink className="back-link" to={backTo}><ArrowLeft size={16} aria-hidden="true" /> All services</PageLink>}
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
    </header>
  );
}

export function ProjectCallout({ inquiry = "/contact" }: { inquiry?: string }) {
  return (
    <section className="project-callout">
      <div className="container project-callout-inner">
        <div>
          <h2>Have a project in mind?</h2>
          <p>Tell us what you need and our engineering team will get in touch.</p>
        </div>
        <PageLink to={inquiry} className="button button-accent">Discuss your project <ArrowUpRight size={18} aria-hidden="true" /></PageLink>
      </div>
    </section>
  );
}
