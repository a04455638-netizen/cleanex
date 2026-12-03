"use client";

import * as React from "react";
import { CheckCircle2, Info, AlertTriangle, XCircle, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type ToastVariant = "success" | "info" | "warning" | "error";

const toastStyles: Record<ToastVariant, { icon: React.ReactNode; border: string; bg: string }> = {
  success: {
    icon: <CheckCircle2 className="h-5 w-5 text-[#10B981]" />,
    border: "border-[#A7F3D0]",
    bg: "bg-[#ECFDF5]",
  },
  info: {
    icon: <Info className="h-5 w-5 text-[#0EA5E9]" />,
    border: "border-[#BAE6FD]",
    bg: "bg-[#F0F9FF]",
  },
  warning: {
    icon: <AlertTriangle className="h-5 w-5 text-[#F59E0B]" />,
    border: "border-[#FDE68A]",
    bg: "bg-[#FFFBEB]",
  },
  error: {
    icon: <XCircle className="h-5 w-5 text-[#EF4444]" />,
    border: "border-[#FECACA]",
    bg: "bg-[#FEF2F2]",
  },
};

export function Toast({
  variant = "success",
  title,
  description,
  onClose,
  className,
}: {
  variant?: ToastVariant;
  title: string;
  description?: string;
  onClose?: () => void;
  className?: string;
}) {
  const style = toastStyles[variant];
  return (
    <div
      role="status"
      className={cn(
        "flex items-start gap-3 rounded-2xl border p-4 shadow-[0_8px_24px_-4px_rgba(6,61,50,0.08)]",
        style.border,
        style.bg,
        className
      )}
    >
      <div className="mt-0.5 shrink-0">{style.icon}</div>
      <div className="flex-1">
        <p className="text-sm font-bold text-[#102820]">{title}</p>
        {description && <p className="mt-0.5 text-xs text-[#5B6B65]">{description}</p>}
      </div>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Yopish"
          className="rounded-full p-1 text-[#5B6B65] hover:bg-white/70 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
