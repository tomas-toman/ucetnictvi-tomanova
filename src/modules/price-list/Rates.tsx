import RateCard from "./RateCard";
import { RATE_GROUPS } from "./rateGroups";

export default function Rates() {
  return (
    <>
      <div data-reveal="children" className="mt-16 mb-8 text-left">
        <h3 className="text-2xl font-medium text-teal">Jednorázové služby</h3>
        <p className="mt-1 text-dim-gray">
          Daňová přiznání, závěrky a odborná pomoc
        </p>
      </div>

      <div data-reveal="children" className="grid gap-6 md:grid-cols-2">
        {RATE_GROUPS.map(({ title, rates }) => (
          <RateCard key={title} title={title} rates={rates} />
        ))}
      </div>
    </>
  );
}
