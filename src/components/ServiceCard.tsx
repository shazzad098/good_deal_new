import { ArrowUpRight } from "lucide-react";
import { PageLink } from "./PageLink";
import type { ServiceCardData } from "../data/services";
import { ServiceIcon } from "./ServiceIcon";

export function ServiceCard({ data, expanded }: { data: ServiceCardData; expanded: boolean }) {
  return (
    <article className="service-card">
      <PageLink className="service-link" to={data.path}>
        <div className="service-image">
          <img src={expanded ? data.directoryImage : data.homeImage} alt="" loading="lazy" decoding="async" />
          <span className="service-icon" aria-hidden="true"><ServiceIcon kind={data.icon} /></span>
        </div>
        <div className="service-card-body">
          <div className="service-card-title">
            <h3>{data.title}</h3>
            <span className="card-arrow"><ArrowUpRight size={19} aria-hidden="true" /></span>
          </div>
          {expanded && (
            <>
              <p>{data.description}</p>
              <ul className="tag-list" aria-label="Capabilities">
                {data.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            </>
          )}
        </div>
      </PageLink>
    </article>
  );
}
