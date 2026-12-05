import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "gold" | "outline";
  className?: string;
};

const variants = {
  gold: "bg-[#0077ee] text-white hover:bg-[#0066d6]",
  outline: "border border-white/15 bg-white/5 text-white hover:bg-white/10",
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
        "inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium transition duration-200",
        variants[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}
