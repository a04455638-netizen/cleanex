import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-[#38E0C4] text-[#063D32] hover:bg-[#2BCBB0] shadow-[0_2px_8px_-2px_rgba(6,61,50,0.18)]",
        secondary:
          "bg-[#063D32] text-white hover:bg-[#085042] shadow-[0_2px_8px_-2px_rgba(6,61,50,0.2)]",
        outline:
          "border border-[#DDEEE8] bg-white text-[#102820] hover:bg-[#F8FFFD] hover:border-[#24CFC8]",
        ghost:
          "bg-transparent text-[#102820] hover:bg-[#E9FBF6] hover:text-[#063D32]",
        subtle:
          "bg-[#E9FBF6] text-[#063D32] hover:bg-[#D5F6EC]",
        danger:
          "bg-[#EF4444] text-white hover:bg-[#DC2626]",
      },
      size: {
        sm: "h-9 px-4 text-xs rounded-full",
        md: "h-11 px-6 text-sm rounded-full",
        lg: "h-12 px-7 text-base rounded-full",
        icon: "h-10 w-10 rounded-full p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, loading = false, disabled, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        disabled={disabled || loading}
        aria-busy={loading}
        {...props}
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };
