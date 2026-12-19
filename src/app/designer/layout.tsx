import type { ReactNode } from "react";
import { SiFigma } from "react-icons/si";
import { PortfolioFrame } from "@/components/portfolio-frame";

const designerIndex = [
  { name: "Work", href: "#work" },
  { name: "Designing Oasis", href: "#workflow" },
  { name: "Contact", href: "#contact" },
] as const;

export default function DesignerLayout({ children }: { children: ReactNode }) {
  return (
    <PortfolioFrame path="/designer" label="Design" mark={<SiFigma />} index={designerIndex}>
      {children}
    </PortfolioFrame>
  );
}
