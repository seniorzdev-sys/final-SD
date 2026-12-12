import Link from "next/link";
import Icon from "./Icon";

// variant: "primary" | "ghost"
export default function Button({ href, variant = "primary", children, arrow = true, className = "", ...rest }) {
  return (
    <Link href={href} className={`btn btn-${variant} ${className}`.trim()} {...rest}>
      <span>{children}</span>
      {arrow && <Icon name="ArrowRight" size={18} className="btn-arrow" />}
    </Link>
  );
}
