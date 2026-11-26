import { ComponentType, SVGProps } from "react";
import Bitcoin from "@/components/icons/Bitcoin";
import Calculator from "@/components/icons/Calculator";
import Car from "@/components/icons/Car";
import Chart from "@/components/icons/Chart";
import People from "@/components/icons/People";
import Percentage from "@/components/icons/Percentage";
import Phone from "@/components/icons/Phone";
import Wrench from "@/components/icons/Wrench";

export type Rate = {
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  label: string;
  detail?: string;
  price: number | [number, number] | string;
  isStartingPrice?: boolean;
  unit?: string;
};

export type RateGroup = {
  title: string;
  rates: Rate[];
};

export const RATE_GROUPS: RateGroup[] = [
  {
    title: "Daňové služby",
    rates: [
      {
        Icon: Percentage,
        label: "Daňové přiznání fyzické osoby",
        detail: "výdaje procentem z příjmů",
        price: 2000,
      },
      {
        Icon: Calculator,
        label: "Daňové přiznání fyzické osoby",
        detail: "z daňové evidence",
        price: 3500,
        isStartingPrice: true,
      },
      {
        Icon: Chart,
        label: "Účetní závěrka a přiznání právnické osoby",
        detail: "podle rozsahu a složitosti",
        price: [6000, 15000],
      },
      {
        Icon: Car,
        label: "Silniční daň / daň z nemovitých věcí",
        detail: "daňové přiznání",
        price: 1000,
        isStartingPrice: true,
      },
    ],
  },
  {
    title: "Konzultace a ostatní služby",
    rates: [
      {
        Icon: Phone,
        label: "Účetní konzultace",
        detail: "včetně komunikace s úřady",
        price: 700,
        unit: "hod.",
      },
      {
        Icon: Wrench,
        label: "Rekonstrukce účetnictví",
        detail: "oprava chyb z minulých období",
        price: [800, 1200],
        unit: "hod.",
      },
      {
        Icon: Bitcoin,
        label: "Účtování kryptoměn",
        price: "individuální cena",
      },
      {
        Icon: People,
        label: "Mzdy a personalistika",
        price: "pouze po dohodě",
      },
    ],
  },
];
