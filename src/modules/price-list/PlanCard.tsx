import Button from "@/components/Button";
import { cn } from "@/lib/cn";
import { formatAmount } from "./formatPrice";
import type { MonthlyPlan } from "./plans";

type PlanCardProps = MonthlyPlan;

export default function PlanCard({
  title,
  description,
  isRecommended = false,
  tiers,
}: PlanCardProps) {
  return (
    <li
      className={cn(
        "relative flex flex-col rounded-md border bg-white p-6 text-left shadow-sm transition-[translate,box-shadow] duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg md:p-8",
        isRecommended ? "border-teal ring-1 ring-teal" : "border-dim-gray/20",
      )}
    >
      {isRecommended && (
        <span className="absolute -top-3 left-6 rounded-md bg-teal px-3 py-1 text-xs font-semibold uppercase tracking-wide text-ghost-white md:left-8">
          Nejčastější volba
        </span>
      )}

      <h4 className="text-2xl font-medium text-charcoal">{title}</h4>
      <p className="mt-1 text-dim-gray">{description}</p>

      <ul className="my-6 divide-y divide-dim-gray/15 border-y border-dim-gray/15">
        {tiers.map(({ label, documentLimit, price }) => (
          <li
            key={`${label}-${documentLimit}`}
            className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-4"
          >
            <span className="flex min-w-32 flex-1 flex-col">
              <span className="font-medium text-charcoal">{label}</span>
              <span className="text-sm text-dim-gray">
                do {documentLimit} dokladů měsíčně
              </span>
            </span>
            <span className="whitespace-nowrap text-dim-gray">
              <span className="text-sm">od </span>
              <span className="text-2xl font-bold text-teal">
                {formatAmount(price)} Kč
              </span>
              <span className="text-sm"> / měs.</span>
            </span>
          </li>
        ))}
      </ul>

      <Button href="#kontakt" fullWidth className="mt-auto justify-center">
        Mám zájem<span className="sr-only"> o paušál {title}</span>
      </Button>
    </li>
  );
}
