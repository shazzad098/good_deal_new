import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { PageLink } from "../PageLink";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <img className="hero-image" src="/images/solar.jpg" alt="" fetchPriority="high" />
      <div className="container hero-inner">
        <div className="hero-content">
          <p className="eyebrow">Engineering &amp; infrastructure</p>
          <h1 id="hero-title">Engineering that<br className="hero-break" /> <em>powers progress.</em></h1>
          <p className="hero-subtitle">
            Turnkey engineering for power distribution, fire safety, solar energy and industrial construction across Bangladesh.
          </p>
          <div className="button-row">
            <PageLink to="/services" className="button button-accent">
              Explore services <ArrowUpRight size={18} aria-hidden="true" />
            </PageLink>
            <PageLink to="/contact" className="button button-ghost">
              Talk to our team <ArrowDown size={16} aria-hidden="true" />
            </PageLink>
          </div>
        </div>
        <div className="hero-location"><MapPin size={15} aria-hidden="true" /> Dhaka, Bangladesh</div>
      </div>
    </section>
  );
}
