import type { LucideIcon } from "lucide-react";
import { NavLink } from "react-router-dom";

export function Link({
  href,
  text,
  className,
  icon: Icon,
}: {
  href: string;
  text: string;
  className: string;
  icon: LucideIcon;
}) {
  return (
    <NavLink to={href} className={className}>
      <Icon />
      {text}
    </NavLink>
  );
}
