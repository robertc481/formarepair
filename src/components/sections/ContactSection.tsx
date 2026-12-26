import { company } from "@/content/company";
import { QuotationForm } from "@/features/quotation/QuotationForm";

export function ContactSection() {
  return (
    <section id="kontakt" className="bg-paper py-20">
      <div className="container-forma grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="tech-label">03 / Kontakt</p>
          <h2 className="display mt-3 text-4xl md:text-6xl">Pokaż nam uszkodzenie.</h2>
          <p className="mt-5 max-w-md text-base leading-7 text-muted">
            Prześlij zdjęcia i krótki opis. Sprawdzimy możliwości naprawy i przygotujemy
            indywidualną wycenę.
          </p>
          <dl className="mt-10 space-y-5 text-sm">
            <div>
              <dt className="tech-label">Telefon</dt>
              <dd className="mt-1 text-lg font-semibold">
                <a href={company.phoneHref}>{company.phoneDisplay}</a>
              </dd>
            </div>
            <div>
              <dt className="tech-label">E-mail</dt>
              <dd className="mt-1 text-lg font-semibold">
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </dd>
            </div>
            <div>
              <dt className="tech-label">Obszar działania</dt>
              <dd className="mt-1">{company.areaDetail}</dd>
            </div>
          </dl>
        </div>
        <QuotationForm />
      </div>
    </section>
  );
}
