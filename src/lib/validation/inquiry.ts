import { z } from "zod";
import { cooperationModels, durations, surfaceOptions } from "@/content/services";

export const MAX_FILE_COUNT = 6;
export const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;
export const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
] as const;

const modelValues = cooperationModels.map((model) => model.formValue);
const durationValues = durations.map((duration) => duration.label);

export const inquiryFieldsSchema = z
  .object({
    name: z.string().trim().min(2, "Podaj imię i nazwisko."),
    phone: z
      .string()
      .trim()
      .min(9, "Podaj numer telefonu.")
      .regex(/^[+\d\s()-]+$/, "Podaj poprawny numer telefonu."),
    email: z.email("Podaj poprawny adres e-mail."),
    location: z.string().trim().optional(),
    model: z.enum(modelValues as [string, ...string[]], {
      error: "Wybierz model współpracy.",
    }),
    duration: z.string().optional(),
    surface: z.enum(surfaceOptions as unknown as [string, ...string[]], {
      error: "Wybierz rodzaj powierzchni.",
    }),
    description: z.string().trim().min(10, "Opisz uszkodzenie w kilku zdaniach."),
  })
  .superRefine((value, context) => {
    if (value.model === "Specjalista na czas") {
      if (!value.duration || !durationValues.includes(value.duration as (typeof durationValues)[number])) {
        context.addIssue({
          code: "custom",
          path: ["duration"],
          message: "Wybierz czas pracy specjalisty.",
        });
      }
    }
  });

export type InquiryFields = z.infer<typeof inquiryFieldsSchema>;

export function validateImageFile(file: { name: string; size: number; type: string }) {
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return "Plik jest za duży. Maksymalny rozmiar to 5 MB.";
  }

  const extension = file.name.split(".").pop()?.toLowerCase();
  const allowedExtensions = ["jpg", "jpeg", "png", "webp", "heic", "heif"];
  const typeAllowed =
    ACCEPTED_IMAGE_TYPES.includes(file.type as (typeof ACCEPTED_IMAGE_TYPES)[number]) ||
    (extension ? allowedExtensions.includes(extension) : false);

  if (!typeAllowed) {
    return "Nieobsługiwany format. Dodaj plik JPG, PNG, WEBP lub HEIC.";
  }

  return null;
}
