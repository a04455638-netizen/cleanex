import type { OrderStatus } from "../types";

export const ORDER_STATUS_FLOW: OrderStatus[] = [
  "new",
  "confirmed",
  "pickup_scheduled",
  "picked_up",
  "received",
  "cleaning",
  "quality_check",
  "ready",
  "out_for_delivery",
  "delivered",
];

const ALLOWED_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  new: ["confirmed", "pickup_scheduled", "received", "cancelled"],
  confirmed: ["pickup_scheduled", "received", "cancelled"],
  pickup_scheduled: ["picked_up", "cancelled"],
  picked_up: ["received", "cancelled"],
  received: ["cleaning", "cancelled"],
  cleaning: ["quality_check", "ready", "cancelled"],
  quality_check: ["ready", "cleaning", "cancelled"],
  ready: ["out_for_delivery", "delivered", "cancelled"],
  out_for_delivery: ["delivered", "ready", "cancelled"],
  delivered: [],
  cancelled: [],
};

export function isValidStatusTransition(
  from: OrderStatus,
  to: OrderStatus
): boolean {
  if (from === to) return false;
  return ALLOWED_TRANSITIONS[from]?.includes(to) ?? false;
}

export function getAllowedNextStatuses(current: OrderStatus): OrderStatus[] {
  return ALLOWED_TRANSITIONS[current] ?? [];
}

export function isOrderEditable(status: OrderStatus): boolean {
  return status !== "delivered" && status !== "cancelled";
}
