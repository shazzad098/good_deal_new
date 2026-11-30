import { Mail, MapPin, Phone, UserRound } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { ContactForm } from "../ContactForm";
import { INQUIRY_EMAIL, SALES_EMAIL } from "../../lib/sendInquiry";

const office = "18 No. East Merul Nimtola, Anandanagar Road, Badda, Dhaka-1215, Bangladesh";
const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office)}`;

export function ContactSection() {
  const [params] = useSearchParams();
  const service = params.get("service") ?? "";
  const topic = params.get("topic") ?? "";

  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-heading">
      <div className="container contact-layout">
        <div className="contact-copy">
          <p className="eyebrow">Good Deal engineering &amp; supply</p>
          <h1 id="contact-heading">Contact Good Deal</h1>
          <p>Tell us about your site, scope and timeline so our engineering team can help.</p>
          <dl className="contact-details">
            <div>
              <dt><MapPin size={19} aria-hidden="true" /> Head office</dt>
              <dd><a href={directions} target="_blank" rel="noopener noreferrer">{office}</a></dd>
            </div>
            <div>
              <dt><Phone size={18} aria-hidden="true" /> Phone</dt>
              <dd><a href="tel:+8801619302150">+880 1619-302150</a></dd>
            </div>
            <div>
              <dt><Mail size={18} aria-hidden="true" /> Email</dt>
              <dd>
                {[SALES_EMAIL, INQUIRY_EMAIL, "supplychain@gooddeal-bd.com", "good.deal326@gmail.com"].map((email) => (
                  <a key={email} href={`mailto:${email}`}>{email}</a>
                ))}
              </dd>
            </div>
            <div>
              <dt><UserRound size={18} aria-hidden="true" /> Managing director</dt>
              <dd>MD. Prince</dd>
            </div>
          </dl>
        </div>
        <div className="contact-panel">
          <h3>Send an inquiry</h3>
          <ContactForm key={`${service}:${topic}`} initialService={service} initialTopic={topic} />
        </div>
      </div>
    </section>
  );
}
