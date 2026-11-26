import { formatAmount } from "./formatPrice";
import type { Rate, RateGroup } from "./rateGroups";

type RateCardProps = RateGroup;

function formatRatePrice({ price, isStartingPrice, unit }: Rate) {
  if (typeof price === "string") return price;

  const amount = `${formatAmount(price)} Kč`;
  const withUnit = unit ? `${amount} / ${unit}` : amount;
  return isStartingPrice ? `od ${withUnit}` : withUnit;
}

export default function RateCard({ title, rates }: RateCardProps) {
  return (
    <div className="rounded-md border border-dim-gray/20 bg-white p-6 text-left shadow-sm transition-[translate,box-shadow] duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg md:p-8">
      <h4 className="text-2xl font-medium text-charcoal">{title}</h4>

      <hr className="my-6 border-dim-gray/15" />

      <ul className="flex flex-col gap-5">
        {rates.map((rate) => (
          <li
            key={`${rate.label}-${rate.detail}`}
            className="flex items-start gap-4"
          >
            <span className="shrink-0 rounded-md bg-teal/15 p-2">
              <rate.Icon className="size-5 text-teal" />
            </span>
            <div className="flex flex-1 flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 pt-1.5">
              <span className="flex min-w-40 flex-1 flex-col">
                <span className="font-medium text-charcoal">{rate.label}</span>
                {rate.detail && (
                  <span className="text-sm text-dim-gray">{rate.detail}</span>
                )}
              </span>
              <span className="whitespace-nowrap font-semibold text-teal">
                {formatRatePrice(rate)}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
