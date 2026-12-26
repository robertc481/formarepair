import type { Metadata } from "next";
import { company } from "@/content/company";

export const metadata: Metadata = {
  title: "Polityka prywatności",
  description: "Informacja o przetwarzaniu danych przesyłanych przez formularz wyceny FORMA.",
};

export default function PrivacyPage() {
  return (
    <article className="bg-paper py-16">
      <div className="container-forma max-w-3xl">
        <p className="tech-label">Dokument</p>
        <h1 className="display mt-3 text-4xl">Polityka prywatności</h1>
        <div className="mt-8 space-y-5 text-sm leading-7 text-ink/80">
          <p>
            Ta strona opisuje, w jaki sposób formularz wyceny przetwarza dane przekazane
            przez osobę zgłaszającą uszkodzenie powierzchni.
          </p>
          <p>
            Administratorem danych jest {company.legalName}. Dane kontaktowe widoczne na
            stronie mają charakter roboczy do czasu potwierdzenia oficjalnych danych firmy.
          </p>
          <p>
            Formularz zbiera imię, telefon, adres e-mail, miejscowość, model współpracy,
            rodzaj powierzchni, opis uszkodzenia oraz dobrowolnie dodane zdjęcia. Dane są
            używane wyłącznie do przygotowania odpowiedzi i wyceny.
          </p>
          <p>
            Zapytania są wysyłane na skrzynkę firmową po skonfigurowaniu usługi poczty.
            W trybie deweloperskim wiadomość nie jest dostarczana.
          </p>
          <p>
            W sprawach dotyczących danych można napisać na adres {company.email}. Pełne
            dane rejestrowe administratora zostaną uzupełnione przed publikacją produkcyjną.
          </p>
        </div>
      </div>
    </article>
  );
}
