import { deliverInquiry } from "@/lib/email/deliver-inquiry";
import { rateLimit } from "@/lib/inquiry/rate-limit";
import { detectImageMime } from "@/lib/validation/files";
import {
  inquiryFieldsSchema,
  MAX_FILE_COUNT,
  MAX_FILE_SIZE_BYTES,
  validateImageFile,
} from "@/lib/validation/inquiry";

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!rateLimit(ip)) {
    return Response.json(
      { ok: false, message: "Zbyt wiele prób. Spróbuj ponownie za kilka minut." },
      { status: 429 },
    );
  }

  const formData = await request.formData();
  const parsed = inquiryFieldsSchema.safeParse({
    name: formData.get("name"),
    phone: formData.get("phone"),
    email: formData.get("email"),
    location: formData.get("location") || undefined,
    model: formData.get("model"),
    duration: formData.get("duration") || undefined,
    surface: formData.get("surface"),
    description: formData.get("description"),
  });

  if (!parsed.success) {
    return Response.json(
      { ok: false, message: "Uzupełnij wymagane pola formularza." },
      { status: 400 },
    );
  }

  const files = formData
    .getAll("photos")
    .filter((entry): entry is File => entry instanceof File && entry.size > 0);

  if (files.length > MAX_FILE_COUNT) {
    return Response.json(
      { ok: false, message: `Możesz dodać maksymalnie ${MAX_FILE_COUNT} zdjęć.` },
      { status: 400 },
    );
  }

  const attachments = [];
  for (const file of files) {
    const clientError = validateImageFile(file);
    if (clientError || file.size > MAX_FILE_SIZE_BYTES) {
      return Response.json(
        { ok: false, message: clientError ?? "Plik jest za duży." },
        { status: 400 },
      );
    }

    const bytes = new Uint8Array(await file.arrayBuffer());
    if (!detectImageMime(bytes)) {
      return Response.json(
        { ok: false, message: "Jeden z plików nie jest obsługiwanym zdjęciem." },
        { status: 400 },
      );
    }

    attachments.push({
      filename: file.name,
      content: Buffer.from(bytes),
    });
  }

  try {
    const delivery = await deliverInquiry(parsed.data, attachments);
    return Response.json({
      ok: true,
      delivered: delivery.delivered,
      mode: delivery.mode,
      message: delivery.delivered
        ? "Dziękujemy. Zapytanie zostało wysłane — odpowiemy z wyceną tak szybko, jak to możliwe."
        : "Zapytanie zostało przyjęte w trybie deweloperskim. Wiadomość e-mail nie została wysłana, ponieważ brakuje konfiguracji poczty.",
    });
  } catch {
    return Response.json(
      { ok: false, message: "Nie udało się wysłać zapytania. Spróbuj ponownie." },
      { status: 502 },
    );
  }
}
