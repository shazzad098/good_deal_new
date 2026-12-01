import { useId, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { services } from "../data/services";
import { sendInquiry, INQUIRY_EMAIL, type InquiryPayload } from "../lib/sendInquiry";

function inquiryDraft(inquiry: InquiryPayload) {
  const subject = "New website inquiry — Good Deal";
  const body = [
    `Name: ${inquiry.name}`,
    `Email: ${inquiry.email}`,
    inquiry.company && `Company: ${inquiry.company}`,
    inquiry.phone && `Phone: ${inquiry.phone}`,
    inquiry.service && `Service: ${inquiry.service}`,
  ].filter(Boolean).join("\r\n") + `\r\n\r\n${inquiry.message}`;

  const gmail = new URL("https://mail.google.com/mail/");
  gmail.search = new URLSearchParams({ view: "cm", fs: "1", to: INQUIRY_EMAIL, su: subject, body }).toString();
  const mailtoParams = new URLSearchParams({ subject, body }).toString().replace(/\+/g, "%20");
  return { gmail: gmail.href, mailto: `mailto:${INQUIRY_EMAIL}?${mailtoParams}` };
}

export function ContactForm({ initialService = "", initialTopic = "" }: {
  initialService?: string;
  initialTopic?: string;
}) {
  const id = useId();
  const submitting = useRef(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error" | "activation-required" | "draft">("idle");
  const [emailDraft, setEmailDraft] = useState<ReturnType<typeof inquiryDraft>>();
  const selectedService = services.find((service) => service.path === initialService)?.title ?? "";

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting.current) return;

    const form = event.currentTarget;
    const fields = new FormData(form);
    const field = (key: string) => String(fields.get(key) ?? "").trim();
    const message = form.elements.namedItem("message") as HTMLTextAreaElement;

    if (!field("message")) {
      message.setCustomValidity("Please describe your project.");
      message.reportValidity();
      return;
    }

    const inquiry = {
      name: field("name"),
      company: field("company"),
      email: field("email"),
      phone: field("phone"),
      service: field("service"),
      message: field("message"),
      honeypot: field("_honey"),
    };
    const draft = inquiryDraft(inquiry);
    setEmailDraft(draft);
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    if (submitter instanceof HTMLButtonElement && submitter.value === "gmail") {
      window.open(draft.gmail, "_blank", "noopener,noreferrer");
      setStatus("draft");
      return;
    }

    submitting.current = true;
    setStatus("submitting");
    try {
      const result = await sendInquiry(inquiry);
      if (result === "accepted") form.reset();
      setStatus(result === "accepted" ? "success" : result);
    } catch {
      setStatus("error");
    } finally {
      submitting.current = false;
    }
  };

  return (
    <form className="contact-form" onSubmit={onSubmit} aria-busy={status === "submitting"}>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor={`${id}-name`}>Full name <span>*</span></label>
          <input id={`${id}-name`} name="name" autoComplete="name" placeholder="Your name" required pattern=".*\S.*" maxLength={120} />
        </div>
        <div className="form-field">
          <label htmlFor={`${id}-company`}>Company</label>
          <input id={`${id}-company`} name="company" autoComplete="organization" placeholder="Company name" maxLength={160} />
        </div>
      </div>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor={`${id}-email`}>Email <span>*</span></label>
          <input id={`${id}-email`} name="email" type="email" autoComplete="email" placeholder="you@company.com" required maxLength={254} />
        </div>
        <div className="form-field">
          <label htmlFor={`${id}-phone`}>Phone</label>
          <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" placeholder="+880" maxLength={40} />
        </div>
      </div>
      <div className="form-field">
        <label htmlFor={`${id}-service`}>Service interest</label>
        <select id={`${id}-service`} name="service" defaultValue={selectedService}>
          <option value="">Select a service</option>
          {services.map((service) => <option key={service.path}>{service.title}</option>)}
          <option>General inquiry</option>
        </select>
      </div>
      <div className="form-field">
        <label htmlFor={`${id}-message`}>Project details <span>*</span></label>
        <textarea
          id={`${id}-message`}
          name="message"
          placeholder="Describe your project and timeline"
          defaultValue={selectedService && initialTopic ? `I'm interested in ${initialTopic.slice(0, 160)}.\n\n` : ""}
          onInput={(event) => event.currentTarget.setCustomValidity("")}
          required
          maxLength={4000}
          rows={4}
        />
      </div>
      <input type="text" name="_honey" hidden tabIndex={-1} autoComplete="off" />
      <div className="button-row form-submit">
        <button className="button button-dark" type="submit" disabled={status === "submitting"}>
          {status === "submitting" ? "Sending…" : "Send inquiry"} <ArrowUpRight size={18} aria-hidden="true" />
        </button>
        <button className="button button-email" type="submit" value="gmail" disabled={status === "submitting"}>
          <Mail size={17} aria-hidden="true" /> Open in Gmail
        </button>
      </div>
      <div className="form-feedback" role="status">
        {status === "success" && <p className="success-message">Your inquiry was submitted. Thank you for contacting Good Deal.</p>}
        {emailDraft && (status === "error" || status === "activation-required" || status === "draft") && (
          <p className={status === "draft" ? "draft-message" : "error-message"}>
            {status === "error" && "The form service did not confirm your inquiry. "}
            {status === "activation-required" && "The website form is awaiting verification. "}
            {status === "draft" && "Review your draft and press Send in Gmail. "}
            <a href={emailDraft.gmail} target="_blank" rel="noopener noreferrer">Open the draft in Gmail</a>
            {" or "}
            <a href={emailDraft.mailto}>use your email app</a>.
          </p>
        )}
      </div>
    </form>
  );
}
