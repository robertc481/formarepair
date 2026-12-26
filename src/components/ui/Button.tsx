import Link from "next/link";
import { cn } from "@/lib/utils/cn";

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost" | "dark";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
  showArrow?: boolean;
};

const variants = {
  primary:
    "bg-copper text-ink hover:bg-copper-dark border border-copper",
  ghost:
    "bg-transparent text-white border border-white/25 hover:border-white/60",
  dark: "bg-ink-raised text-white border border-line-dark hover:border-white/30",
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  type = "button",
  disabled,
  onClick,
  showArrow = true,
}: ButtonProps) {
  const classes = cn(
    "inline-flex min-h-12 items-center justify-center gap-2 px-5 text-sm font-semibold transition-colors",
    variants[variant],
    disabled && "cursor-not-allowed opacity-60",
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {children}
        {showArrow ? <span aria-hidden="true">↗</span> : null}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} disabled={disabled} onClick={onClick}>
      {children}
      {type === "submit" ? <span aria-hidden="true">↗</span> : null}
    </button>
  );
}
