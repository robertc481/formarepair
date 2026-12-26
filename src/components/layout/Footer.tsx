import Link from "next/link";
import { company } from "@/content/company";
import { footerNavigation } from "@/content/navigation";
import { BackToTop } from "@/components/layout/BackToTop";

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="container-forma grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <p className="flex items-baseline gap-2">
            <span className="text-xl font-extrabold">{company.name}</span>
            <span className="text-[10px] tracking-[0.18em] text-white/55 uppercase">
              {company.descriptor}
            </span>
          </p>
          <p className="mt-4 max-w-xs text-sm leading-6 text-white/65">
            Precyzyjna renowacja, rekonstrukcja i retusz powierzchni twardych z dojazdem
            do klienta na terenie Poznania i okolic.
          </p>
        </div>
        <div>
          <p className="tech-label">Nawigacja</p>
          <ul className="mt-4 space-y-2 text-sm">
            {footerNavigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-white/80 hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="tech-label">Kontakt</p>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li>
              <a href={company.phoneHref}>{company.phoneDisplay}</a>
            </li>
            <li>
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </li>
            <li>{company.area}</li>
          </ul>
        </div>
        <div>
          <p className="tech-label">Social</p>
          <p className="mt-4 text-sm text-white/55">
            Profile społecznościowe zostaną uzupełnione po potwierdzeniu adresów.
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-forma flex flex-col gap-3 py-5 text-xs tracking-[0.12em] text-white/55 uppercase md:flex-row md:items-center md:justify-between">
          <p>
            © {company.year} {company.legalName}{" "}
            <Link href="/polityka-prywatnosci" className="ml-2 normal-case tracking-normal">
              Polityka prywatności
            </Link>
          </p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
