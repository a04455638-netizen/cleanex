import * as React from "react";
import { cn } from "@/lib/utils";

export interface CleanixLogoProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "horizontal" | "icon";
  tone?: "dark" | "light";
  size?: "sm" | "md" | "lg";
}

const sizeMap = {
  sm: { icon: 28, text: "text-lg", gap: "gap-2" },
  md: { icon: 34, text: "text-xl", gap: "gap-2.5" },
  lg: { icon: 42, text: "text-2xl", gap: "gap-3" },
};

/**
 * Geometric CLEANIX brand mark.
 * Represents ordered textile layers, precision cleaning, and modern SaaS operations.
 */
export function CleanixSymbol({
  size = 34,
  tone = "dark",
  className,
}: {
  size?: number;
  tone?: "dark" | "light";
  className?: string;
}) {
  const bgFill = tone === "dark" ? "#063D32" : "#FFFFFF";
  const primaryFill = "#38E0C4";
  const accentFill = "#24CFC8";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="11" fill={bgFill} />
      {/* Precision geometric weave / layered surface mark */}
      <path
        d="M12 14.5C12 13.1193 13.1193 12 14.5 12H25.5C26.8807 12 28 13.1193 28 14.5V16.5H16.5V28H14.5C13.1193 28 12 26.8807 12 25.5V14.5Z"
        fill={primaryFill}
      />
      <rect x="19" y="19" width="9" height="9" rx="2.5" fill={accentFill} />
      <circle cx="23.5" cy="23.5" r="2" fill={bgFill} />
    </svg>
  );
}

export function CleanixLogo({
  variant = "horizontal",
  tone = "dark",
  size = "md",
  className,
  ...props
}: CleanixLogoProps) {
  const { icon, text, gap } = sizeMap[size];

  return (
    <div
      className={cn("inline-flex items-center select-none", gap, className)}
      {...props}
    >
      <CleanixSymbol size={icon} tone={tone} />
      {variant === "horizontal" && (
        <span
          className={cn(
            "font-extrabold tracking-tight leading-none",
            text,
            tone === "dark" ? "text-[#063D32]" : "text-white"
          )}
        >
          CLEAN<span className="text-[#24CFC8]">IX</span>
        </span>
      )}
    </div>
  );
}
