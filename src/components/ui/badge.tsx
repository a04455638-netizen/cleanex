import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide transition-colors",
  {
    variants: {
      variant: {
        default: "bg-[#E9FBF6] text-[#063D32] border border-[#DDEEE8]",
        primary: "bg-[#38E0C4] text-[#063D32]",
        secondary: "bg-[#063D32] text-white",
        outline: "border border-[#DDEEE8] bg-white text-[#5B6B65]",
        success: "bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0]",
        warning: "bg-[#FFFBEB] text-[#92400E] border border-[#FDE68A]",
        error: "bg-[#FEF2F2] text-[#991B1B] border border-[#FECACA]",
        info: "bg-[#F0F9FF] text-[#075985] border border-[#BAE6FD]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, className }))} {...props} />;
}

export type OrderStatus = "active" | "pending" | "completed" | "cancelled" | "info";

const statusConfig: Record<
  OrderStatus,
  { label: string; variant: VariantProps<typeof badgeVariants>["variant"]; dot: string }
> = {
  active: { label: "Jarayonda", variant: "info", dot: "bg-[#0EA5E9]" },
  pending: { label: "Kutilmoqda", variant: "warning", dot: "bg-[#F59E0B]" },
  completed: { label: "Yakunlandi", variant: "success", dot: "bg-[#10B981]" },
  cancelled: { label: "Bekor qilindi", variant: "error", dot: "bg-[#EF4444]" },
  info: { label: "Yangi", variant: "default", dot: "bg-[#24CFC8]" },
};

export function StatusBadge({
  status,
  label,
  className,
}: {
  status: OrderStatus;
  label?: string;
  className?: string;
}) {
  const cfg = statusConfig[status];
  return (
    <Badge variant={cfg.variant} className={className}>
      <span className={cn("h-1.5 w-1.5 rounded-full", cfg.dot)} aria-hidden="true" />
      {label ?? cfg.label}
    </Badge>
  );
}
