import type { ReactNode } from "react";
import { Link } from "@/lib/router-compat";
import { cn } from "@/lib/utils";
import "@/components/home/home.css";
import "@/components/nieuw/landing.css";

interface AnimatedButtonProps {
  children: ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  /** Alleen zonder to en href: een formulier versturen. */
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
  /** outline = de tweede knop, alleen een rand. */
  variant?: "solid" | "outline";
}

/** De knop van de site (.hn-cta in home.css): Nieuwblik-groen met een schuine hoek die bij hover verspringt. Zonder pijl. */
const AnimatedButton = ({ children, to, href, onClick, type = "button", disabled = false, className, variant = "solid" }: AnimatedButtonProps) => {
  const stijl = cn("hn-cta", variant === "outline" && "hn-cta--lijn", className);
  const tekst = <span>{children}</span>;
  if (to) {
    return (
      <Link to={to} className={stijl}>
        {tekst}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={stijl} target="_blank" rel="noopener noreferrer">
        {tekst}
      </a>
    );
  }
  return (
    <button type={type} disabled={disabled} onClick={onClick} className={cn(stijl, "disabled:pointer-events-none disabled:opacity-60")}>
      {tekst}
    </button>
  );
};

export { AnimatedButton };
