import { ArrowUpRight } from "lucide-react";
import { PageLink } from "../PageLink";
import { services } from "../../data/services";
import { SALES_EMAIL } from "../../lib/sendInquiry";
import { Wordmark } from "./Navbar";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-intro">
            <PageLink to="/" className="wordmark" aria-label="Good Deal home"><Wordmark /></PageLink>
            <p>Turnkey engineering and supply for industrial and commercial projects in Bangladesh.</p>
          </div>
          <nav aria-label="Footer services">
            <h2>Services</h2>
            <ul>{services.map((service) => <li key={service.path}><PageLink to={service.path}>{service.title}</PageLink></li>)}</ul>
          </nav>
          <nav aria-label="Footer company links">
            <h2>Company</h2>
            <ul>
              <li><PageLink to="/about">About</PageLink></li>
              <li><PageLink to="/why-us">Why Us</PageLink></li>
              <li><PageLink to="/authorized-agent">Authorized Agent</PageLink></li>
              <li><PageLink to="/contact">Contact</PageLink></li>
            </ul>
          </nav>
          <div className="footer-contact">
            <h2>Get in touch</h2>
            <a href={`mailto:${SALES_EMAIL}`}>{SALES_EMAIL} <ArrowUpRight size={15} aria-hidden="true" /></a>
            <a href="tel:+8801619302150">+880 1619-302150</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Good Deal</span>
          <span>Dhaka, Bangladesh</span>
        </div>
      </div>
    </footer>
  );
}
