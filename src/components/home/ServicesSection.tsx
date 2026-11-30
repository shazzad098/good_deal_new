import { ArrowUpRight } from "lucide-react";
import { PageLink } from "../PageLink";
import { services } from "../../data/services";
import { ServiceCard } from "../ServiceCard";

export function ServicesSection({ expanded = false }: { expanded?: boolean }) {
  return (
    <section className="section services-section" id="services" aria-labelledby="services-heading">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{expanded ? "Service directory" : "What we do"}</p>
            <h2 id="services-heading">{expanded ? "Explore our capabilities" : "Our engineering services"}</h2>
          </div>
          {!expanded && (
            <PageLink className="text-link" to="/services">View all services <ArrowUpRight size={18} aria-hidden="true" /></PageLink>
          )}
        </div>
        <div className={`service-grid${expanded ? " service-grid-expanded" : ""}`} data-reveal>
          {services.map((service) => <ServiceCard key={service.path} data={service} expanded={expanded} />)}
        </div>
      </div>
    </section>
  );
}
