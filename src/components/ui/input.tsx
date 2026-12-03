import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", label, hint, error, id, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-[#102820]"
          >
            {label}
          </label>
        )}
        <input
          id={inputId}
          type={type}
          ref={ref}
          aria-invalid={Boolean(error)}
          className={cn(
            "flex h-11 w-full rounded-xl border border-[#DDEEE8] bg-white px-3.5 py-2 text-sm text-[#102820] placeholder:text-[#768881] transition-colors",
            "hover:border-[#C2DFD5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24CFC8] focus-visible:border-[#24CFC8]",
            "disabled:cursor-not-allowed disabled:bg-[#F1FAF7] disabled:opacity-60",
            error && "border-[#EF4444] focus-visible:ring-[#EF4444]",
            className
          )}
          {...props}
        />
        {error ? (
          <p className="text-xs font-medium text-[#EF4444]">{error}</p>
        ) : hint ? (
          <p className="text-xs text-[#5B6B65]">{hint}</p>
        ) : null}
      </div>
    );
  }
);
Input.displayName = "Input";

export interface PhoneInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  hint?: string;
  error?: string;
}

export const PhoneInput = React.forwardRef<HTMLInputElement, PhoneInputProps>(
  ({ className, label, hint, error, id, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-[#102820]"
          >
            {label}
          </label>
        )}
        <div
          className={cn(
            "flex h-11 w-full items-center overflow-hidden rounded-xl border border-[#DDEEE8] bg-white transition-colors",
            "hover:border-[#C2DFD5] focus-within:ring-2 focus-within:ring-[#24CFC8] focus-within:border-[#24CFC8]",
            error && "border-[#EF4444] focus-within:ring-[#EF4444]",
            props.disabled && "cursor-not-allowed bg-[#F1FAF7] opacity-60"
          )}
        >
          <span className="flex h-full items-center border-r border-[#DDEEE8] bg-[#F8FFFD] px-3 text-sm font-semibold text-[#063D32] select-none">
            +998
          </span>
          <input
            id={inputId}
            ref={ref}
            type="tel"
            inputMode="numeric"
            placeholder="90 123 45 67"
            aria-invalid={Boolean(error)}
            className={cn(
              "h-full w-full bg-transparent px-3.5 text-sm text-[#102820] placeholder:text-[#768881] focus:outline-none disabled:cursor-not-allowed",
              className
            )}
            {...props}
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
PhoneInput.displayName = "PhoneInput";
