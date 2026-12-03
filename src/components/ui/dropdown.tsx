"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface DropdownItem {
  label: string;
  value: string;
  onSelect?: () => void;
}

export function Dropdown({
  triggerLabel,
  items,
  className,
}: {
  triggerLabel: string;
  items: DropdownItem[];
  className?: string;
}) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={ref} className={cn("relative inline-block text-left", className)}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="inline-flex h-10 items-center gap-2 rounded-full border border-[#DDEEE8] bg-white px-4 text-sm font-semibold text-[#102820] transition-colors hover:border-[#24CFC8] hover:bg-[#F8FFFD] cursor-pointer"
      >
        {triggerLabel}
        <ChevronDown
          className={cn("h-4 w-4 text-[#5B6B65] transition-transform", open && "rotate-180")}
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-30 mt-2 w-48 origin-top-right rounded-2xl border border-[#DDEEE8] bg-white p-1.5 shadow-[0_8px_24px_-4px_rgba(6,61,50,0.12)]"
        >
          {items.map((item) => (
            <button
              key={item.value}
              type="button"
              role="menuitem"
              onClick={() => {
                item.onSelect?.();
                setOpen(false);
              }}
              className="flex w-full items-center rounded-xl px-3 py-2 text-left text-sm font-medium text-[#102820] transition-colors hover:bg-[#E9FBF6] hover:text-[#063D32] cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
