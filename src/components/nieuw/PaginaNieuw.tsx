import type { ReactNode } from "react";
import VoetNieuw from "@/components/home/VoetNieuw";
import "@/components/home/home.css";
import "@/components/nieuw/pagina.css";

/** Het raamwerk van een pagina in de nieuwe stijl: antraciet met korrel, de inhoud en de nieuwe footer. */
const PaginaNieuw = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className="min-h-screen bg-[#1d1f20]">
    <div className={`hn hp${className ? ` ${className}` : ""}`}>{children}</div>
    <VoetNieuw />
  </div>
);

export default PaginaNieuw;
