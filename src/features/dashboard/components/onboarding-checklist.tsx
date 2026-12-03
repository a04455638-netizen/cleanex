import * as React from "react";
import { CheckCircle2, Circle } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { OnboardingChecklist } from "../types";

export function OnboardingChecklistCard({
  checklist,
}: {
  checklist: OnboardingChecklist;
}) {
  const items = [
    { label: "Kompaniya profilini to'ldirish", done: checklist.hasCompanyProfile },
    { label: "Birinchi xizmatni yaratish", done: checklist.hasService },
    { label: "Xizmat narxini belgilash", done: checklist.hasServicePrice },
    { label: "Birinchi mijozni qo'shish", done: checklist.hasCustomer },
    { label: "Birinchi buyurtmani yaratish (Keyingi bosqich)", done: checklist.hasOrder },
  ];

  return (
    <Card className="p-6">
      <h3 className="text-base font-bold text-[#063D32]">
        Boshlash uchun qadamlar
      </h3>
      <p className="mt-1 text-xs text-[#5B6B65]">
        Tizimdan to&apos;liq foydalanish uchun quyidagi bosqichlarni bajaring.
      </p>
      <ul className="mt-4 space-y-2.5">
        {items.map((item) => (
          <li
            key={item.label}
            className="flex items-center gap-2.5 text-sm font-medium text-[#102820]"
          >
            {item.done ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981]" />
            ) : (
              <Circle className="h-4 w-4 shrink-0 text-[#C2DFD5]" />
            )}
            <span className={item.done ? "line-through text-[#5B6B65]" : ""}>
              {item.label}
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
