"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface TabItem {
  value: string;
  label: string;
  content: React.ReactNode;
}

export function Tabs({
  items,
  defaultValue,
  className,
}: {
  items: TabItem[];
  defaultValue?: string;
  className?: string;
}) {
  const [active, setActive] = React.useState(defaultValue ?? items[0]?.value);
  const current = items.find((item) => item.value === active) ?? items[0];

  return (
    <div className={cn("w-full", className)}>
      <div
        role="tablist"
        className="inline-flex flex-wrap gap-1 rounded-full border border-[#DDEEE8] bg-[#F8FFFD] p-1"
      >
        {items.map((item) => {
          const isSelected = item.value === current?.value;
          return (
            <button
              key={item.value}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActive(item.value)}
              className={cn(
                "rounded-full px-4 py-1.5 text-sm font-semibold transition-all cursor-pointer",
                isSelected
                  ? "bg-[#063D32] text-white shadow-xs"
                  : "text-[#5B6B65] hover:text-[#102820]"
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      {current && (
        <div role="tabpanel" className="mt-4">
          {current.content}
        </div>
      )}
    </div>
  );
}
