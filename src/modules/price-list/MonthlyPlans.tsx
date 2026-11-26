import { formatAmount } from "./formatPrice";
import PlanCard from "./PlanCard";
import { EXTRA_DOCUMENT_PRICE, MONTHLY_PLANS } from "./plans";

const NOTES = [
  {
    label: "Doklad nad rámec sjednaného paušálu",
    value: `${formatAmount(EXTRA_DOCUMENT_PRICE)} Kč`,
  },
  {
    label: "Větší společnosti, e-shopy a kryptoměny",
    value: "individuální cena",
  },
];

export default function MonthlyPlans() {
  return (
    <>
      <h3
        data-reveal="self"
        className="mb-8 text-left text-2xl font-medium text-teal"
      >
        Měsíční paušály
      </h3>

      <ul data-reveal="children" className="grid gap-6 md:grid-cols-2">
        {MONTHLY_PLANS.map((plan) => (
          <PlanCard key={plan.title} {...plan} />
        ))}
      </ul>

      <ul
        data-reveal="self"
        className="mt-6 flex flex-col gap-x-8 gap-y-2 rounded-md bg-teal/10 px-5 py-3 text-left text-charcoal md:flex-row md:flex-wrap md:justify-center"
      >
        {NOTES.map(({ label, value }) => (
          <li
            key={label}
            className="flex items-start gap-2.5 before:mt-2.5 before:size-1.5 before:shrink-0 before:rounded-full before:bg-teal"
          >
            <span>
              {label}:{" "}
              <strong className="font-semibold text-teal">{value}</strong>
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
