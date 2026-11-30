import { useRef, useState } from "react";
import { ArrowUpRight, Building2, ChevronRight, House, Menu, ShieldCheck, Wrench, X, BadgeCheck } from "lucide-react";
import { useLocation } from "react-router-dom";
import { PageLink } from "../PageLink";
import { services } from "../../data/services";
import { sitePages } from "../../data/sitePages";

const navigation = [
  { ...sitePages.home, Icon: House },
  { ...sitePages.about, Icon: Building2 },
  { ...sitePages.services, Icon: Wrench },
  { ...sitePages.advantages, Icon: ShieldCheck },
  { ...sitePages.agent, Icon: BadgeCheck },
];

export function Wordmark() {
  return (
    <>
      <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
      <span className="brand-text"><strong>GOOD DEAL<span>.</span></strong><small>Engineering &amp; Supply</small></span>
    </>
  );
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();
  const currentPath = pathname.replace(/\/+$/, "") || "/";

  return (
    <header className="site-header">
      <div className="container header-inner" onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }}>
        <PageLink to="/" className="wordmark" aria-label="Good Deal home"><Wordmark /></PageLink>
        <button
          className="menu-toggle"
          ref={menuButton}
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>{menuOpen ? "Close" : "Menu"}</span>
          {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
        </button>
        {menuOpen && <div className="menu-scrim" aria-hidden="true" onClick={() => setMenuOpen(false)} />}
        <nav id="primary-nav" className={`primary-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          <ul>
            {navigation.map(({ label, path, Icon }) => {
              const sectionActive = path === sitePages.services.path && services.some((service) =>
                currentPath === service.path || currentPath.startsWith(`${service.path}/`));
              return (
                <li key={path}>
                  <PageLink to={path} onClick={() => setMenuOpen(false)} aria-current={currentPath === path ? "page" : sectionActive ? "true" : undefined}>
                    <span className="mobile-nav-icon"><Icon size={18} aria-hidden="true" /></span>
                    {label} <ChevronRight className="mobile-link-arrow" size={16} aria-hidden="true" />
                  </PageLink>
                </li>
              );
            })}
          </ul>
          <PageLink
            to={sitePages.contact.path}
            className="button button-dark header-cta"
            onClick={() => setMenuOpen(false)}
            aria-current={currentPath === sitePages.contact.path ? "page" : undefined}
          >
            Contact <ArrowUpRight size={16} aria-hidden="true" />
          </PageLink>
        </nav>
      </div>
    </header>
  );
}
