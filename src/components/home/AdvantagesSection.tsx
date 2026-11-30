import { HighlightIcon } from "../HighlightIcon";

const advantages = [
  { icon: "compliance", title: "Standards-led delivery", text: "We design and install systems with applicable IEC, NFPA and BNBC requirements in mind." },
  { icon: "import", title: "Direct sourcing", text: "We import core components directly and supply genuine equipment with manufacturer warranties." },
  { icon: "sustainable", title: "Energy-efficient design", text: "Our solar and energy-efficiency services support projects from design through ongoing maintenance." },
  { icon: "expertise", title: "Local technical support", text: "Our engineers support projects through installation, commissioning and operation." },
];

export function AdvantagesSection() {
  return (
    <section className="section advantages-section" id="advantages" aria-labelledby="advantages-heading">
      <div className="container">
        <div className="section-heading">
          <h2 id="advantages-heading">How we work</h2>
        </div>
        <div className="advantages-grid">
          {advantages.map(({ icon, title, text }) => (
            <article key={icon} data-reveal>
              <span className="advantage-icon" aria-hidden="true"><HighlightIcon name={icon} /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
