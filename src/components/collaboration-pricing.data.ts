/** Owner-supplied prices, 2026-09-12. CZK only. No invented online rate or terms. */
export type PricingLanguage = "cs" | "en";
export type TrainingPrice = {
  id: string;
  label: Record<PricingLanguage, string>;
  minutes: number;
  priceCzk: number;
  perPerson: boolean;
  regular?: boolean;
};
export const TRAINING_PRICES: readonly TrainingPrice[] = [
  { id: "individual-single", label: { cs: "Individuální jednorázový", en: "One-to-one · single session" }, minutes: 60, priceCzk: 1000, perPerson: false },
  { id: "individual-regular", label: { cs: "Individuální pravidelný", en: "One-to-one · regular sessions" }, minutes: 60, priceCzk: 800, perPerson: false, regular: true },
  { id: "pair", label: { cs: "Ve dvojici", en: "Train as a pair" }, minutes: 60, priceCzk: 600, perPerson: true },
  { id: "small-group", label: { cs: "V malé skupině (3–6 lidí)", en: "Small group (3–6 people)" }, minutes: 75, priceCzk: 500, perPerson: true },
];
export const REGULAR_TRAINING = { minPrepaidSessions: 4, priceForFourCzk: 3200 } as const;
export function formatTrainingPrice(amount: number, language: PricingLanguage): string {
  const value = String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, language === "cs" ? "\u00a0" : ",");
  return language === "cs" ? `${value}\u00a0Kč` : `CZK\u00a0${value}`;
}
