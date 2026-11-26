import Check from "@/components/icons/Check";

const INCLUDED_SERVICES = [
  "Vedení účetnictví nebo daňové evidence",
  "Průběžná kontrola dokladů",
  "Zaúčtování bankovních výpisů",
  "U plátců DPH běžná agenda DPH a kontrolní hlášení",
];

const PRICING_STEPS = [
  {
    title: "Úvodní konzultace",
    description:
      "Společně projdeme množství dokladů, typ podnikání, režim DPH a specifika vaší účetní agendy.",
  },
  {
    title: "Individuální nabídka",
    description:
      "Na základě těchto informací připravím nabídku na míru vašemu podnikání.",
  },
  {
    title: "Jasné podmínky",
    description:
      "Případné práce nad sjednaný rozsah účtuji podle předem dohodnutých podmínek.",
  },
];

const CARD_STYLE =
  "flex flex-col rounded-md bg-teal p-6 text-left text-white shadow-sm md:p-8";

export default function PricingInfo() {
  return (
    <div data-reveal="children" className="mt-10 grid gap-6 md:grid-cols-2">
      <div className={CARD_STYLE}>
        <h4 className="text-2xl font-medium">Co zahrnuje spolupráce</h4>

        <ul className="my-6 flex flex-col gap-3">
          {INCLUDED_SERVICES.map((service) => (
            <li key={service} className="flex items-start gap-3">
              <span className="mt-0.5 shrink-0 rounded-full bg-white p-1 text-teal">
                <Check className="size-3" />
              </span>
              {service}
            </li>
          ))}
        </ul>

        <p className="mt-auto border-t border-white/20 pt-6 text-sm leading-relaxed text-white/80">
          Roční účetní závěrky, daňová přiznání, mimořádné práce a mzdová
          agenda nejsou součástí paušálu, pokud se nedohodneme jinak. Rozsah a
          způsob počítání dokladů sjednáme před zahájením spolupráce.
        </p>
      </div>

      <div className={CARD_STYLE}>
        <h4 className="text-2xl font-medium">Jak stanovím cenu</h4>

        <ol className="mt-6 flex flex-col gap-5">
          {PRICING_STEPS.map(({ title, description }, index) => (
            <li key={title} className="flex items-start gap-4">
              <span
                aria-hidden="true"
                className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/15 font-bold"
              >
                {index + 1}
              </span>
              <span className="flex flex-col">
                <span className="font-medium">{title}</span>
                <span className="text-white/80">{description}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
