import { ArrowUpRight } from "lucide-react";
import { PageLink } from "../PageLink";

const brands = [
  { name: "ABB", file: "abb.png", width: 742, height: 285 },
  { name: "Schneider Electric", file: "schneider-electric.svg", width: 218, height: 64 },
  { name: "Siemens", file: "siemens.svg", width: 1000, height: 159, treatment: "brand-logo-dark" },
  { name: "Busbar Trunking (BBT)", file: "busbar-trunking.jpg", width: 369, height: 369, treatment: "brand-product-image" },
  { name: "PCJ Industries", file: "pcj-industries.jpg", width: 693, height: 99 },
];

export function AboutSection() {
  return (
    <section className="section about-section" id="about" aria-labelledby="about-heading">
      <div className="container about-layout" data-reveal>
        <div className="about-image">
          <img src="/images/construction.jpg" alt="Steel framing at an industrial construction site" width="1376" height="768" loading="lazy" />
        </div>
        <div className="about-copy">
          <h2 id="about-heading">Global technology.<br />Local engineering.</h2>
          <p>Good Deal is an engineering and supply-chain firm based in Dhaka, Bangladesh. We source genuine equipment directly from international manufacturers and support projects from design and procurement through installation and maintenance.</p>
          <p>We source components from ABB, Schneider Electric and Siemens. We also supply fire and life safety systems, including fire steel doors from PCJ Industries Co., Ltd. (Thailand).</p>
          <PageLink to="/authorized-agent" className="text-link">View authorized partnership <ArrowUpRight size={17} aria-hidden="true" /></PageLink>
        </div>
      </div>
      <div className="container">
        <div className="manufacturers" data-reveal>
          <h3 id="manufacturer-heading">Manufacturers and equipment</h3>
          <ul aria-labelledby="manufacturer-heading">
            {brands.map(({ name, file, width, height, treatment }) => (
              <li key={name}>
                <figure className="brand-card">
                  <div className={treatment ? `brand-media ${treatment}` : "brand-media"}>
                    <img src={`/images/brands/${file}`} alt="" width={width} height={height} loading="lazy" decoding="async" />
                  </div>
                  <figcaption>{name}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
