import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "gold" | "outline";
  className?: string;
};

const variants = {
  gold: "bg-[#0077ee] text-white shadow-[0_10px_28px_rgba(0,119,238,0.35)] hover:bg-[#0066d6]",
  outline: "border border-white/70 text-white hover:bg-white hover:text-black",
};

/**
 * Navigation button used for the main calls to action.
 * Gold is the primary action. Outline is the secondary action on dark backgrounds.
 */
export function ButtonLink({
  href,
  children,
  variant = "gold",
  className,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-md px-5 py-3 text-sm font-semibold tracking-wide transition duration-200",
        variants[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}
