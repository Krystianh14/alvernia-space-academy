import type { ReactNode } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";

const arrows = { right: ArrowRight, down: ArrowDown, external: ArrowUpRight };

export function ActionLink({
  children,
  href,
  variant = "primary",
  arrow = "right",
}: {
  children: ReactNode;
  href: string;
  variant?: "primary" | "outline" | "inline";
  arrow?: keyof typeof arrows;
}) {
  const Icon = arrows[arrow];

  return (
    <a className={`action action--${variant}`} href={href}>
      {children}
      <Icon aria-hidden="true" size={17} />
    </a>
  );
}
