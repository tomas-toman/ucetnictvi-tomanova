export type PlanTier = {
  label: string;
  documentLimit: number;
  price: number;
};

export type MonthlyPlan = {
  title: string;
  description: string;
  isRecommended?: boolean;
  tiers: PlanTier[];
};

export const EXTRA_DOCUMENT_PRICE = 35;

export const MONTHLY_PLANS: MonthlyPlan[] = [
  {
    title: "Pro živnostníky (OSVČ)",
    description: "Daňová evidence a přehledy pro podnikatele",
    tiers: [
      { label: "Neplátce DPH", documentLimit: 10, price: 1200 },
      { label: "Neplátce DPH", documentLimit: 30, price: 1800 },
      { label: "Plátce DPH", documentLimit: 30, price: 2500 },
    ],
  },
  {
    title: "Pro firmy (s.r.o.)",
    description: "Podvojné účetnictví pro společnosti",
    isRecommended: true,
    tiers: [
      { label: "Neplátce DPH", documentLimit: 30, price: 2900 },
      { label: "Plátce DPH", documentLimit: 50, price: 3900 },
      { label: "Plátce DPH", documentLimit: 100, price: 5000 },
    ],
  },
];
