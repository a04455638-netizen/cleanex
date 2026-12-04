import type {
  OrderPricingInput,
  OrderPricingResult,
  PricingLineBreakdown,
  PricingLineInput,
} from "../types";

/**
 * Computes billable quantity using integer-safe decimal scaling (100x)
 * to avoid floating-point drift.
 */
export function computeBillableQuantity(line: PricingLineInput): number {
  const qty = Math.max(0, line.quantity || 0);
  let raw = qty;

  switch (line.unit) {
    case "sqm": {
      const w = Math.max(0, line.width ?? 0);
      const l = Math.max(0, line.length ?? 0);
      raw = (Math.round(w * 100) * Math.round(l * 100) * Math.round(qty * 100)) / 1_000_000;
      break;
    }
    case "linear_m": {
      const l = Math.max(0, line.length ?? 0);
      raw = (Math.round(l * 100) * Math.round(qty * 100)) / 10_000;
      break;
    }
    case "kg": {
      raw = Math.max(0, line.weightKg ?? qty);
      break;
    }
    case "hour": {
      raw = Math.max(0, line.durationHours ?? qty);
      break;
    }
    case "item": {
      raw = qty;
      break;
    }
    case "fixed": {
      raw = 1;
      break;
    }
  }

  const minQ = Math.max(0, line.minBillableQuantity ?? 0);
  return Math.max(raw, minQ);
}

export function calculateLinePricing(line: PricingLineInput): PricingLineBreakdown {
  const billableQuantity = computeBillableQuantity(line);
  let effectiveUnitPrice = Math.max(0, Math.round(line.unitPrice));

  const seenIds = new Set<string>();
  const modifiers = (line.modifiers ?? []).filter((m) => {
    if (seenIds.has(m.id)) return false;
    seenIds.add(m.id);
    return true;
  });

  for (const mod of modifiers) {
    if (mod.ruleType === "alt_unit_price") {
      effectiveUnitPrice = Math.max(0, Math.round(mod.value));
    }
  }

  const baseAmount = Math.round(billableQuantity * effectiveUnitPrice);
  const appliedModifiers: Array<{ name: string; amount: number }> = [];
  let modifierTotal = 0;

  for (const mod of modifiers) {
    if (mod.ruleType === "alt_unit_price") continue;
    let amt = 0;
    if (mod.ruleType === "fixed_surcharge") {
      amt = Math.round(mod.value);
    } else if (mod.ruleType === "percent_surcharge") {
      amt = Math.round((baseAmount * mod.value) / 100);
    } else if (mod.ruleType === "per_unit_surcharge") {
      amt = Math.round(billableQuantity * mod.value);
    }
    if (amt > 0) {
      appliedModifiers.push({ name: mod.name, amount: amt });
      modifierTotal += amt;
    }
  }

  const preMinTotal = baseAmount + modifierTotal;
  const minCharge = Math.max(0, Math.round(line.minServiceCharge ?? 0));
  const minChargeAdjustment = preMinTotal < minCharge ? minCharge - preMinTotal : 0;

  return {
    serviceId: line.serviceId,
    serviceName: line.serviceName,
    unit: line.unit,
    billableQuantity,
    effectiveUnitPrice,
    baseAmount,
    modifierTotal,
    minChargeAdjustment,
    lineTotal: preMinTotal + minChargeAdjustment,
    appliedModifiers,
  };
}

export function calculateOrderPricing(input: OrderPricingInput): OrderPricingResult {
  const lines = input.lines.map(calculateLinePricing);
  const baseSubtotal = lines.reduce((s, l) => s + l.baseAmount + l.minChargeAdjustment, 0);
  const modifiersTotal = lines.reduce((s, l) => s + l.modifierTotal, 0);

  let discountAmount = 0;
  if (input.discountPercent && input.discountPercent > 0) {
    discountAmount += Math.round((baseSubtotal * Math.min(100, input.discountPercent)) / 100);
  }
  if (input.discountFixedUzs && input.discountFixedUzs > 0) {
    discountAmount += Math.round(input.discountFixedUzs);
  }
  discountAmount = Math.min(discountAmount, baseSubtotal + modifiersTotal);

  const afterDiscount = Math.max(0, baseSubtotal + modifiersTotal - discountAmount);

  const pickupFee = Math.max(0, Math.round(input.pickupFeeUzs ?? 0));
  let deliveryFee = Math.max(0, Math.round(input.deliveryFeeUzs ?? 0));
  if (
    input.freeDeliveryThresholdUzs !== null &&
    input.freeDeliveryThresholdUzs !== undefined &&
    afterDiscount >= input.freeDeliveryThresholdUzs
  ) {
    deliveryFee = 0;
  }

  const preMinOrder = afterDiscount + pickupFee + deliveryFee;
  const minOrder = Math.max(0, Math.round(input.minOrderAmountUzs ?? 0));
  const minOrderAdjustment = preMinOrder < minOrder ? minOrder - preMinOrder : 0;

  return {
    lines,
    baseSubtotal,
    modifiersTotal,
    discountAmount,
    pickupFee,
    deliveryFee,
    minOrderAdjustment,
    finalTotal: preMinOrder + minOrderAdjustment,
  };
}
