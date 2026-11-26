import Button from "@/components/Button";
import ArrowRight from "@/components/icons/ArrowRight";

export default function StartupCta() {
  return (
    <div
      data-reveal="self"
      className="mt-16 flex flex-col gap-6 rounded-md bg-linear-to-br from-teal to-lapis p-6 text-left text-white shadow-sm md:flex-row md:items-center md:justify-between md:p-10"
    >
      <div className="flex flex-col gap-2">
        <h3 className="text-2xl font-medium">Začínáte podnikat?</h3>
        <p className="max-w-xl text-white/85">
          Ráda vám pomohu s nastavením účetnictví od samého začátku. Úvodní
          nezávazná konzultace je zdarma.
        </p>
      </div>

      <Button
        href="#kontakt"
        variant="inverse"
        fullWidth="mobile"
        className="shrink-0 justify-center px-6 py-3 font-medium"
      >
        Domluvit konzultaci
        <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
      </Button>
    </div>
  );
}
