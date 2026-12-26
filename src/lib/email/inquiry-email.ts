import type { InquiryFields } from "@/lib/validation/inquiry";

export function renderInquiryEmail(fields: InquiryFields, submittedAt: string, fileCount: number) {
  return `
    <h1>Nowe zapytanie o wycenę</h1>
    <p><strong>Czas:</strong> ${submittedAt}</p>
    <p><strong>Imię:</strong> ${escapeHtml(fields.name)}</p>
    <p><strong>Telefon:</strong> ${escapeHtml(fields.phone)}</p>
    <p><strong>E-mail:</strong> ${escapeHtml(fields.email)}</p>
    <p><strong>Miejscowość:</strong> ${escapeHtml(fields.location || "nie podano")}</p>
    <p><strong>Model:</strong> ${escapeHtml(fields.model)}</p>
    <p><strong>Czas pracy:</strong> ${escapeHtml(fields.duration || "nie dotyczy")}</p>
    <p><strong>Powierzchnia:</strong> ${escapeHtml(fields.surface)}</p>
    <p><strong>Opis:</strong> ${escapeHtml(fields.description)}</p>
    <p><strong>Liczba zdjęć:</strong> ${fileCount}</p>
  `;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
