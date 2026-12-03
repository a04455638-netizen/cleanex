import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  hint?: string;
  error?: string;
  options: SelectOption[];
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, hint, error, options, id, ...props }, ref) => {
    const generatedId = React.useId();
    const selectId = id ?? generatedId;

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={selectId}
            className="block text-sm font-medium text-[#102820]"
          >
            {label}
          </label>
        )}
        <div className="relative">
          <select
            id={selectId}
            ref={ref}
            aria-invalid={Boolean(error)}
            className={cn(
              "flex h-11 w-full appearance-none rounded-xl border border-[#DDEEE8] bg-white pl-3.5 pr-10 py-2 text-sm text-[#102820] transition-colors",
              "hover:border-[#C2DFD5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24CFC8] focus-visible:border-[#24CFC8]",
              "disabled:cursor-not-allowed disabled:bg-[#F1FAF7] disabled:opacity-60",
              error && "border-[#EF4444] focus-visible:ring-[#EF4444]",
              className
            )}
            {...props}
          >
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B6B65]"
            aria-hidden="true"
          />
        </div>
        {error ? (
          <p className="text-xs font-medium text-[#EF4444]">{error}</p>
        ) : hint ? (
          <p className="text-xs text-[#5B6B65]">{hint}</p>
        ) : null}
      </div>
    );
  }
);
Select.displayName = "Select";
