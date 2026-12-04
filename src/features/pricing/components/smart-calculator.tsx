"use client";

import * as React from "react";
import Link from "next/link";
import { RotateCcw, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { formatUzs } from "@/features/dashboard/utils/format";
import { calculateOrderPricing } from "../utils/engine";
import type { PricingUnit } from "@/features/orders/types";
import type { PricingModifier } from "../types";

const availableModifiers: PricingModifier[] = [
  { id: "stain", name: "Dog' ketkazish (+15%)", ruleType: "percent_surcharge", value: 15 },
  { id: "express", name: "Tezkor xizmat (+25%)", ruleType: "percent_surcharge", value: 25 },
  { id: "disinfect", name: "Dezinfeksiya (+25 000 so'm)", ruleType: "fixed_surcharge", value: 25000 },
];

export function SmartCalculator() {
  const [unit, setUnit] = React.useState<PricingUnit>("sqm");
  const [unitPrice, setUnitPrice] = React.useState("20000");
  const [width, setWidth] = React.useState("3");
  const [length, setLength] = React.useState("4");
  const [weightKg, setWeightKg] = React.useState("8.5");
  const [quantity, setQuantity] = React.useState("2");
  const [selectedMods, setSelectedMods] = React.useState<string[]>([]);
  const [discountPercent, setDiscountPercent] = React.useState("0");
  const [deliveryFee, setDeliveryFee] = React.useState("30000");

  const activeMods = availableModifiers.filter((m) => selectedMods.includes(m.id));

  const result = calculateOrderPricing({
    lines: [
      {
        serviceId: "calc-preview",
        serviceName: "Tanlangan xizmat",
        unit,
        unitPrice: Number(unitPrice) || 0,
        quantity: Number(quantity) || 1,
        width: Number(width) || 0,
        length: Number(length) || 0,
        weightKg: Number(weightKg) || 0,
        durationHours: Number(quantity) || 1,
        modifiers: activeMods,
      },
    ],
    discountPercent: Number(discountPercent) || 0,
    deliveryFeeUzs: Number(deliveryFee) || 0,
  });

  const line = result.lines[0];

  function resetAll() {
    setUnit("sqm");
    setUnitPrice("20000");
    setWidth("3");
    setLength("4");
    setQuantity("2");
    setSelectedMods([]);
    setDiscountPercent("0");
    setDeliveryFee("30000");
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Left: Inputs */}
      <Card className="lg:col-span-7 p-6 space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <Select
            label="O'lchov birligi"
            value={unit}
            onChange={(e) => setUnit(e.target.value as PricingUnit)}
            options={[
              { value: "sqm", label: "Kvadrat metr (m²)" },
              { value: "linear_m", label: "Pogon metr (m)" },
              { value: "kg", label: "Kilogramm (kg)" },
              { value: "item", label: "Dona" },
              { value: "hour", label: "Soat" },
              { value: "fixed", label: "Qat'iy narx" },
            ]}
          />
          <Input
            label="Birlik narxi (UZS)"
            type="number"
            min={0}
            value={unitPrice}
            onChange={(e) => setUnitPrice(e.target.value)}
          />
        </div>

        {unit === "sqm" && (
          <div className="grid gap-4 sm:grid-cols-3">
            <Input
              label="Eni (m)"
              type="number"
              step="0.1"
              min={0}
              value={width}
              onChange={(e) => setWidth(e.target.value)}
            />
            <Input
              label="Bo'yi (m)"
              type="number"
              step="0.1"
              min={0}
              value={length}
              onChange={(e) => setLength(e.target.value)}
            />
            <Input
              label="Soni"
              type="number"
              min={1}
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            />
          </div>
        )}

        {unit === "linear_m" && (
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Uzunligi (m)"
              type="number"
              step="0.1"
              min={0}
              value={length}
              onChange={(e) => setLength(e.target.value)}
            />
            <Input
              label="Soni"
              type="number"
              min={1}
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            />
          </div>
        )}

        {unit === "kg" && (
          <Input
            label="Umumiy vazn (kg)"
            type="number"
            step="0.1"
            min={0}
            value={weightKg}
            onChange={(e) => setWeightKg(e.target.value)}
          />
        )}

        {(unit === "item" || unit === "hour") && (
          <Input
            label={unit === "item" ? "Dona soni" : "Soatlar soni"}
            type="number"
            min={1}
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
        )}

        {/* Lightweight SVG Measurement Preview for sqm */}
        {unit === "sqm" && (
          <div className="rounded-2xl border border-[#DDEEE8] bg-[#F8FFFD] p-4 flex items-center justify-between gap-4">
            <svg width="110" height="76" viewBox="0 0 110 76" aria-hidden="true">
              <rect
                x="10"
                y="10"
                width="90"
                height="56"
                rx="6"
                fill="#E9FBF6"
                stroke="#24CFC8"
                strokeWidth="2"
              />
              <text x="55" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="#063D32">
                {width}m × {length}m
              </text>
            </svg>
            <div className="text-right text-xs">
              <p className="text-[#5B6B65]">Hisoblanadigan maydon:</p>
              <p className="text-lg font-extrabold text-[#063D32]">
                {line?.billableQuantity ?? 0} m²
              </p>
            </div>
          </div>
        )}

        <div className="space-y-2 border-t border-[#F1FAF7] pt-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[#5B6B65]">
            Qo&apos;shimcha xizmatlar
          </p>
          <div className="flex flex-wrap gap-4">
            {availableModifiers.map((m) => (
              <Checkbox
                key={m.id}
                label={m.name}
                checked={selectedMods.includes(m.id)}
                onChange={(e) =>
                  setSelectedMods((prev) =>
                    e.target.checked ? [...prev, m.id] : prev.filter((x) => x !== m.id)
                  )
                }
              />
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 border-t border-[#F1FAF7] pt-4">
          <Input
            label="Chegirma (%)"
            type="number"
            min={0}
            max={100}
            value={discountPercent}
            onChange={(e) => setDiscountPercent(e.target.value)}
          />
          <Input
            label="Yetkazib berish (UZS)"
            type="number"
            min={0}
            value={deliveryFee}
            onChange={(e) => setDeliveryFee(e.target.value)}
          />
        </div>
      </Card>

      {/* Right: Live Summary */}
      <Card className="lg:col-span-5 p-6 flex flex-col justify-between bg-[#F8FFFD]">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-[#063D32]">Hisob-kitob xulosasi</h2>
            <Badge variant="default">Taxminiy (Estimate)</Badge>
          </div>

          <div className="space-y-2.5 text-sm border-t border-[#DDEEE8] pt-4">
            <div className="flex justify-between">
              <span className="text-[#5B6B65]">Hisoblanadigan miqdor:</span>
              <span className="font-bold">
                {line?.billableQuantity ?? 0} ({unit})
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#5B6B65]">Asosiy summa:</span>
              <span className="font-bold">{formatUzs(result.baseSubtotal)}</span>
            </div>
            {result.modifiersTotal > 0 && (
              <div className="flex justify-between">
                <span className="text-[#5B6B65]">Qo&apos;shimchalar:</span>
                <span className="font-bold">+{formatUzs(result.modifiersTotal)}</span>
              </div>
            )}
            {result.discountAmount > 0 && (
              <div className="flex justify-between text-[#10B981]">
                <span>Chegirma:</span>
                <span className="font-bold">-{formatUzs(result.discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-[#5B6B65]">Yetkazib berish:</span>
              <span className="font-bold">{formatUzs(result.deliveryFee)}</span>
            </div>
            <div className="border-t border-[#DDEEE8] pt-3 flex justify-between text-lg font-extrabold text-[#063D32]">
              <span>Yakuniy summa:</span>
              <span>{formatUzs(result.finalTotal)}</span>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <Button type="button" variant="outline" onClick={resetAll}>
            <RotateCcw className="h-4 w-4" />
            Tozalash
          </Button>
          <Link href="/dashboard/orders/new" className="flex-1">
            <Button className="w-full">
              Buyurtmaga qo&apos;shish
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
