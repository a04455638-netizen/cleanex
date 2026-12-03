import * as React from "react";
import { Loader2, Inbox } from "lucide-react";
import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-xl bg-[#E9FBF6]",
        className
      )}
      aria-hidden="true"
    />
  );
}

export function LoadingState({
  label = "Ma'lumotlar yuklanmoqda...",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-2xl border border-[#DDEEE8] bg-[#F8FFFD] p-10 text-center",
        className
      )}
      role="status"
      aria-live="polite"
    >
      <Loader2 className="h-7 w-7 animate-spin text-[#24CFC8]" aria-hidden="true" />
      <p className="text-sm font-medium text-[#5B6B65]">{label}</p>
    </div>
  );
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: {
  icon?: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#C2DFD5] bg-[#F8FFFD] p-10 text-center",
        className
      )}
    >
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E9FBF6] text-[#063D32]">
        {icon ?? <Inbox className="h-6 w-6" />}
      </div>
      <h4 className="text-base font-bold text-[#102820]">{title}</h4>
      <p className="mt-1 max-w-sm text-sm text-[#5B6B65]">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
