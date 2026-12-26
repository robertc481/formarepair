"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { cooperationModels, durations, surfaceOptions } from "@/content/services";
import { FileUpload } from "@/features/quotation/FileUpload";
import {
  SERVICE_SELECTION_EVENT,
  type ServiceSelectionDetail,
} from "@/lib/inquiry/events";
import { withBasePath } from "@/lib/utils/paths";
import { inquiryFieldsSchema, type InquiryFields } from "@/lib/validation/inquiry";

export function QuotationForm() {
  const [files, setFiles] = useState<File[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const form = useForm<InquiryFields>({
    resolver: zodResolver(inquiryFieldsSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      location: "",
      model: "Wycena indywidualna",
      duration: "",
      surface: "Kamień naturalny / kwarc / granit",
      description: "",
    },
  });

  const model = useWatch({ control: form.control, name: "model" });

  useEffect(() => {
    const onSelect = (event: Event) => {
      const detail = (event as CustomEvent<ServiceSelectionDetail>).detail;
      const selected = cooperationModels.find((item) => item.id === detail.modelId);
      if (!selected) {
        return;
      }
      form.setValue("model", selected.formValue, { shouldDirty: true });
      if (detail.durationId) {
        const duration = durations.find((item) => item.id === detail.durationId);
        if (duration) {
          form.setValue("duration", duration.label, { shouldDirty: true });
        }
      }
    };

    window.addEventListener(SERVICE_SELECTION_EVENT, onSelect);
    return () => window.removeEventListener(SERVICE_SELECTION_EVENT, onSelect);
  }, [form]);

  const onSubmit = form.handleSubmit(async (values) => {
    if (status === "loading") {
      return;
    }

    setStatus("loading");
    setMessage("");

    if (process.env.NEXT_PUBLIC_STATIC_PREVIEW === "true") {
      setStatus("success");
      setMessage(
        "To jest podgląd strony. Formularz nie wysyła jeszcze zapytań — ta wersja służy tylko do obejrzenia wyglądu na telefonie.",
      );
      return;
    }

    const payload = new FormData();
    Object.entries(values).forEach(([key, value]) => {
      if (value) {
        payload.set(key, value);
      }
    });
    files.forEach((file) => payload.append("photos", file));

    try {
      const response = await fetch(withBasePath("/api/inquiries"), {
        method: "POST",
        body: payload,
      });
      const data = (await response.json()) as { ok: boolean; message: string };
      if (!response.ok || !data.ok) {
        setStatus("error");
        setMessage(data.message || "Nie udało się wysłać zapytania.");
        return;
      }
      setStatus("success");
      setMessage(data.message);
    } catch {
      setStatus("error");
      setMessage("Nie udało się wysłać zapytania. Spróbuj ponownie.");
    }
  });

  return (
    <form onSubmit={onSubmit} className="border border-line bg-paper-raised p-5 md:p-8" noValidate>
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Imię *" error={form.formState.errors.name?.message}>
          <input {...form.register("name")} placeholder="np. Anna Nowak" className="field" />
        </Field>
        <Field label="Numer telefonu *" error={form.formState.errors.phone?.message}>
          <input {...form.register("phone")} placeholder="+48 600 000 000" className="field" />
        </Field>
        <Field label="Adres e-mail *" error={form.formState.errors.email?.message}>
          <input {...form.register("email")} placeholder="anna@domena.pl" className="field" />
        </Field>
        <Field label="Miejscowość" error={form.formState.errors.location?.message}>
          <input
            {...form.register("location")}
            placeholder="np. Poznań, Swarzędz, Tarnowo P."
            className="field"
          />
        </Field>
        <Field label="Model współpracy" error={form.formState.errors.model?.message}>
          <select {...form.register("model")} className="field">
            {cooperationModels.map((item) => (
              <option key={item.id} value={item.formValue}>
                {item.formValue}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Rodzaj powierzchni" error={form.formState.errors.surface?.message}>
          <select {...form.register("surface")} className="field">
            {surfaceOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </Field>
      </div>

      {model === "Specjalista na czas" ? (
        <div className="mt-4">
          <Field label="Czas pracy specjalisty" error={form.formState.errors.duration?.message}>
            <select {...form.register("duration")} className="field">
              <option value="">Wybierz czas</option>
              {durations.map((item) => (
                <option key={item.id} value={item.label}>
                  {item.label}
                </option>
              ))}
            </select>
          </Field>
        </div>
      ) : null}

      <div className="mt-4">
        <Field label="Opis uszkodzenia" error={form.formState.errors.description?.message}>
          <textarea
            {...form.register("description")}
            rows={4}
            placeholder="Opisz krótko rodzaj uszkodzenia (np. odprysk na krawędzi blatu, rysa na froncie, przypalenie)..."
            className="field min-h-28"
          />
        </Field>
      </div>

      <div className="mt-4">
        <p className="tech-label mb-2">Zdjęcia uszkodzenia</p>
        <FileUpload files={files} onChange={setFiles} />
      </div>

      <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <Link href="/polityka-prywatnosci" className="text-sm text-muted underline underline-offset-4">
          Informacja o prywatności
        </Link>
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex min-h-12 items-center justify-center bg-copper px-5 text-sm font-semibold text-ink disabled:opacity-60"
        >
          {status === "loading" ? "Wysyłanie zapytania..." : "Wyślij zapytanie ↗"}
        </button>
      </div>

      {status === "error" ? (
        <p className="mt-4 border border-danger px-3 py-2 text-sm text-danger" role="alert">
          {message}
        </p>
      ) : null}
      {status === "success" ? (
        <p className="mt-4 bg-ink px-4 py-3 text-sm text-white" role="status">
          {message}
        </p>
      ) : null}
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="tech-label">{label}</span>
      <span className="mt-2 block">{children}</span>
      {error ? (
        <span className="mt-1 block text-sm text-danger" role="alert">
          {error}
        </span>
      ) : null}
    </label>
  );
}
