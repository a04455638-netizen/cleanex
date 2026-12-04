import type { PricingUnit } from "@/features/orders/types";

export type PricingRuleType =
  | "fixed_surcharge"
  | "percent_surcharge"
  | "per_unit_surcharge"
  | "alt_unit_price";

export interface PricingModifier {
  id: string;
  name: string;
  ruleType: PricingRuleType;
  value: number;
}

export interface PricingLineInput {
  serviceId: string;
  serviceName: string;
  unit: PricingUnit;
  unitPrice: number;
  quantity: number;
  width?: number;
  length?: number;
  weightKg?: number;
  durationHours?: number;
  minBillableQuantity?: number;
  minServiceCharge?: number;
  modifiers?: PricingModifier[];
}

export interface PricingLineBreakdown {
  serviceId: string;
  serviceName: string;
  unit: PricingUnit;
  billableQuantity: number;
  effectiveUnitPrice: number;
  baseAmount: number;
  modifierTotal: number;
  minChargeAdjustment: number;
  lineTotal: number;
  appliedModifiers: Array<{ name: string; amount: number }>;
}

export interface OrderPricingInput {
  lines: PricingLineInput[];
  discountPercent?: number;
  discountFixedUzs?: number;
  pickupFeeUzs?: number;
  deliveryFeeUzs?: number;
  freeDeliveryThresholdUzs?: number | null;
  minOrderAmountUzs?: number;
}

export interface OrderPricingResult {
  lines: PricingLineBreakdown[];
  baseSubtotal: number;
  modifiersTotal: number;
  discountAmount: number;
  pickupFee: number;
  deliveryFee: number;
  minOrderAdjustment: number;
  finalTotal: number;
}
