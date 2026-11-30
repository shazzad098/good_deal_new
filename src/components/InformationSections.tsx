import { useId } from "react";
import { ArrowUpRight, Check, Plus } from "lucide-react";

export interface InfoItem {
  title: string;
  text: string;
}

export interface Reference {
  label: string;
  url: string;
}

export function GuideSection({ title, intro, items, ordered = false }: {
  title: string;
  intro?: string;
  items: InfoItem[];
  ordered?: boolean;
}) {
  const heading = useId();
  const List = ordered ? "ol" : "ul";

  return (
    <section className="section guide-section" aria-labelledby={heading}>
      <div className="container">
        <div className="information-heading" data-reveal>
          <h2 id={heading}>{title}</h2>
          {intro && <p>{intro}</p>}
        </div>
        <List className={ordered ? "guide-grid guide-steps" : "guide-grid"}>
          {items.map((item) => (
            <li key={item.title} data-reveal>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </List>
      </div>
    </section>
  );
}

export function FaqSection({ title = "Frequently asked questions", items, references = [] }: {
  title?: string;
  items: InfoItem[];
  references?: Reference[];
}) {
  const heading = useId();

  return (
    <section className="section faq-section" aria-labelledby={heading}>
      <div className="container faq-layout" data-reveal>
        <div className="faq-heading">
          <h2 id={heading}>{title}</h2>
          {references.length > 0 && (
            <ul className="reference-list" aria-label="Technical references">
              {references.map(({ label, url }) => (
                <li key={url}><a href={url}>{label} <ArrowUpRight size={15} aria-hidden="true" /></a></li>
              ))}
            </ul>
          )}
        </div>
        <div className="faq-list">
          {items.map(({ title: question, text }) => (
            <details key={question}>
              <summary>{question} <Plus size={19} aria-hidden="true" /></summary>
              <p>{text}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PlanningSection({ application, inputs, review }: {
  application: string;
  inputs: string[];
  review?: string;
}) {
  const heading = useId();

  return (
    <section className="section planning-section" aria-labelledby={heading}>
      <div className="container planning-layout" data-reveal>
        <div className="planning-copy">
          <h2 id={heading}>{review ? "Planning this solution" : "Prepare your project brief"}</h2>
          <p>{application}</p>
          {review && <><h3>What to review before approval</h3><p>{review}</p></>}
        </div>
        <div className="planning-checklist">
          <h3>What to share with us</h3>
          <ul>
            {inputs.map((input) => <li key={input}><Check size={17} aria-hidden="true" /><span>{input}</span></li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
