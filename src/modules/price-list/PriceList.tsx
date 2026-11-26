import MonthlyPlans from "./MonthlyPlans";
import PricingInfo from "./PricingInfo";
import Rates from "./Rates";
import StartupCta from "./StartupCta";

export default function PriceList() {
  return (
    <section className="py-10" id="cenik">
      <div className="max-w-300 mx-auto text-center px-4">
        <h2 data-reveal="self" className="text-teal text-3xl font-medium mb-2">
          Ceník účetních služeb
        </h2>
        <p data-reveal="self" className="text-dim-gray mb-8">
          Paušální i jednorázové služby na míru vašemu podnikání. <br />
          Osobní přístup, více než 30 let praxe a možnost spolupráce na dálku.
        </p>

        <MonthlyPlans />
        <PricingInfo />
        <Rates />
        <StartupCta />

        <p data-reveal="self" className="mt-8 text-sm text-dim-gray">
          Nejsem plátcem DPH, uvedené ceny jsou proto konečné. Výsledná cena
          závisí na rozsahu a náročnosti agendy.
        </p>
      </div>
    </section>
  );
}
