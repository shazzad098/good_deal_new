export const INQUIRY_EMAIL = "good.deal326@gmail.com";
export const SALES_EMAIL = "sales@gooddeal-bd.com";

export interface InquiryPayload {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  honeypot: string;
}

export async function sendInquiry(data: InquiryPayload): Promise<"accepted" | "activation-required"> {
  const body = new FormData();
  const contactUrl = new URL(window.location.pathname, window.location.origin);
  const fields = {
    _subject: "New website inquiry — Good Deal",
    _template: "table",
    _captcha: "false",
    _honey: data.honeypot,
    _replyto: data.email,
    _url: contactUrl.href,
    Name: data.name,
    Company: data.company,
    email: data.email,
    Phone: data.phone,
    "Service Interest": data.service,
    Message: data.message,
  };
  Object.entries(fields).forEach(([name, value]) => body.set(name, value));

  const response = await fetch(`https://formsubmit.co/ajax/${INQUIRY_EMAIL}`, {
    method: "POST",
    headers: { Accept: "application/json" },
    body,
    signal: AbortSignal.timeout(15000),
  });

  if (!response.ok) throw new Error(`Inquiry service returned ${response.status}`);

  const result = await response.json() as { success?: boolean | string; message?: string };
  if (typeof result?.message === "string" && /\b(?:activate|activation)\b/i.test(result.message)) {
    return "activation-required";
  }
  if (String(result?.success).toLowerCase() !== "true") {
    throw new Error("Inquiry service did not accept the submission");
  }
  return "accepted";
}
