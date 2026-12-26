export const cooperationModels = [
  {
    id: "individual",
    formValue: "Wycena indywidualna",
    index: "01 / Wycena",
    kicker: "Naprawa punktowa",
    title: "Wycena indywidualna",
    description:
      "Prześlij zdjęcia i opis uszkodzenia. Ocenimy zakres prac i przedstawimy cenę za wykonanie konkretnej naprawy.",
    footnote: "Stała cena za uzgodniony zakres prac",
    cta: "Poproś o wycenę",
  },
  {
    id: "time",
    formValue: "Specjalista na czas",
    index: "02 / Rezerwacja czasu",
    kicker: "Wiele powierzchni",
    title: "Specjalista na czas",
    description:
      "Zarezerwuj specjalistę na wybrany czas i zaplanuj naprawę jednej lub kilku powierzchni.",
    cta: "Zapytaj o termin",
  },
  {
    id: "retainer",
    formValue: "Stała opieka serwisowa",
    index: "Dla firm",
    title: "Stała opieka serwisowa",
    description:
      "Miesięczna obsługa serwisowa dla hoteli, deweloperów, zarządców nieruchomości i obiektów komercyjnych.",
    arrival:
      "Dojazd specjalisty od zgłoszenia, zgodnie z warunkami umowy.",
    cta: "Porozmawiajmy o współpracy",
  },
] as const;

export const durations = [
  {
    id: "2h",
    label: "2 godziny",
    description: "Drobne uszkodzenia i pojedyncze poprawki.",
  },
  {
    id: "half-day",
    label: "Pół dnia",
    description: "Kilka napraw podczas jednej wizyty.",
  },
  {
    id: "full-day",
    label: "Cały dzień",
    description: "Kompleksowy zakres prac w jednej lokalizacji.",
  },
  {
    id: "multi-day",
    label: "Kilka dni",
    description: "Większe realizacje i prace inwestycyjne.",
  },
] as const;

export type CooperationModelId = (typeof cooperationModels)[number]["id"];
export type DurationId = (typeof durations)[number]["id"];

export const surfaceOptions = [
  "Kamień naturalny / kwarc / granit",
  "Ceramika / płytki",
  "Drewno",
  "Laminat",
  "Akryl / wanna / brodzik",
  "Metal",
  "Pozostałe",
] as const;
