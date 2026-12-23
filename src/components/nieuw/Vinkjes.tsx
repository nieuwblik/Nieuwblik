import type { ReactNode } from "react";
import { Check, Plus } from "lucide-react";
import "@/components/nieuw/landing.css";

/** Lijst met vinkjes; `plus` voor uitbreidingen, `breed` voor twee kolommen. */
const Vinkjes = ({ items, plus, breed }: { items: ReactNode[]; plus?: boolean; breed?: boolean }) => {
  const Icoon = plus ? Plus : Check;
  return (
    <ul className={`hl-vink${breed ? " hl-vink--breed" : ""}`}>
      {items.map((item, i) => (
        <li key={i}>
          <Icoon strokeWidth={2.8} aria-hidden="true" />
          <span className="hp-zacht">{item}</span>
        </li>
      ))}
    </ul>
  );
};

export default Vinkjes;
