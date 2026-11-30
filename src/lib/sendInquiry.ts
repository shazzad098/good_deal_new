export const INQUIRY_EMAIL = "prince@goodeal-bd.com";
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

export async function sendInquiry(data: InquiryPayload): Promise<void> {
  const response = await fetch(`https://formsubmit.co/ajax/${INQUIRY_EMAIL}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      _subject: "New website inquiry — Good Deal",
      _template: "table",
      _captcha: "false",
      _honey: data.honeypot,
      _replyto: data.email,
      Name: data.name,
      Company: data.company,
      email: data.email,
      Phone: data.phone,
      "Service Interest": data.service,
      Message: data.message,
    }),
    signal: AbortSignal.timeout(15000),
  });

  if (!response.ok) throw new Error(`Inquiry service returned ${response.status}`);

  const result = await response.json() as { success?: boolean | string };
  if (String(result?.success).toLowerCase() !== "true") {
    throw new Error("Inquiry service did not accept the submission");
  }
}
