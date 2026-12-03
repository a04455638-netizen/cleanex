import * as React from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-[#DDEEE8] bg-white p-6 shadow-[0_2px_8px_-2px_rgba(6,61,50,0.05)] transition-all duration-200",
        className
      )}
      {...props}
    />
  );
}

export interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  priceHint?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export function ServiceCard({
  icon,
  title,
  description,
  priceHint,
  actionLabel = "Batafsil",
  onAction,
  className,
}: ServiceCardProps) {
  return (
    <Card
      className={cn(
        "group flex flex-col justify-between hover:border-[#24CFC8] hover:shadow-[0_12px_28px_-6px_rgba(6,61,50,0.09)]",
        className
      )}
    >
      <div>
        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#E9FBF6] text-[#063D32] transition-colors group-hover:bg-[#38E0C4]">
          {icon}
        </div>
        <h3 className="text-lg font-bold text-[#102820]">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#5B6B65]">{description}</p>
      </div>
      <div className="mt-6 flex items-center justify-between border-t border-[#F1FAF7] pt-4">
        {priceHint ? (
          <span className="text-sm font-bold text-[#063D32]">{priceHint}</span>
        ) : (
          <span />
        )}
        <button
          type="button"
          onClick={onAction}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#063D32] transition-colors hover:text-[#24CFC8] cursor-pointer"
        >
          {actionLabel}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
    </Card>
  );
}

export interface StatsCardProps {
  label: string;
  value: string;
  delta?: string;
  icon?: React.ReactNode;
  className?: string;
}

export function StatsCard({ label, value, delta, icon, className }: StatsCardProps) {
  return (
    <Card className={cn("p-5", className)}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#5B6B65]">
            {label}
          </p>
          <p className="mt-2 text-3xl font-extrabold tracking-tight text-[#063D32]">
            {value}
          </p>
          {delta && (
            <p className="mt-1.5 text-xs font-semibold text-[#10B981]">{delta}</p>
          )}
        </div>
        {icon && (
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E9FBF6] text-[#063D32]">
            {icon}
          </div>
        )}
      </div>
    </Card>
  );
}

export interface TrustCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  className?: string;
}

export function TrustCard({ icon, title, description, className }: TrustCardProps) {
  return (
    <div
      className={cn(
        "flex items-start gap-4 rounded-2xl border border-[#DDEEE8] bg-[#F8FFFD] p-5",
        className
      )}
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#063D32] shadow-xs border border-[#DDEEE8]">
        {icon}
      </div>
      <div>
        <h4 className="text-sm font-bold text-[#102820]">{title}</h4>
        <p className="mt-1 text-sm leading-relaxed text-[#5B6B65]">{description}</p>
      </div>
    </div>
  );
}

export interface FeatureCardProps {
  badge?: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  className?: string;
}

export function FeatureCard({
  badge,
  icon,
  title,
  description,
  className,
}: FeatureCardProps) {
  return (
    <Card className={cn("hover:border-[#C2DFD5]", className)}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#063D32] text-[#38E0C4]">
          {icon}
        </div>
        {badge && (
          <span className="rounded-full bg-[#E9FBF6] px-2.5 py-0.5 text-xs font-semibold text-[#063D32]">
            {badge}
          </span>
        )}
      </div>
      <h3 className="mt-4 text-base font-bold text-[#102820]">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-[#5B6B65]">{description}</p>
    </Card>
  );
}
