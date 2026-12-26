import { Resend } from "resend";
import { renderInquiryEmail } from "@/lib/email/inquiry-email";
import type { InquiryFields } from "@/lib/validation/inquiry";

type Attachment = {
  filename: string;
  content: Buffer;
};

export async function deliverInquiry(
  fields: InquiryFields,
  attachments: Attachment[],
) {
  const submittedAt = new Date().toISOString();
  const mode = process.env.INQUIRY_DELIVERY_MODE;
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.INQUIRY_TO_EMAIL;
  const from = process.env.INQUIRY_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    if (mode === "development" || process.env.NODE_ENV !== "production") {
      return {
        delivered: false,
        mode: "development" as const,
        submittedAt,
      };
    }

    throw new Error("Email delivery is not configured.");
  }

  const resend = new Resend(apiKey);
  const result = await resend.emails.send({
    from,
    to,
    replyTo: fields.email,
    subject: `Zapytanie o wycenę — ${fields.name}`,
    html: renderInquiryEmail(fields, submittedAt, attachments.length),
    attachments: attachments.map((attachment) => ({
      filename: attachment.filename,
      content: attachment.content,
    })),
  });

  if (result.error) {
    throw new Error("Email delivery failed.");
  }

  return {
    delivered: true,
    mode: "production" as const,
    submittedAt,
  };
}
