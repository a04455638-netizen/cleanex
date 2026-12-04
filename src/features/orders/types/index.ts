export type OrderStatus =
  | "new"
  | "confirmed"
  | "pickup_scheduled"
  | "picked_up"
  | "received"
  | "cleaning"
  | "quality_check"
  | "ready"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";

export type PaymentStatus = "unpaid" | "partial" | "paid" | "refunded";

export type PricingUnit = "sqm" | "linear_m" | "kg" | "item" | "fixed" | "hour";

export interface OrderListItem {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  serviceSummary: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  subtotal: number;
  discountAmount: number;
  deliveryFee: number;
  totalAmount: number;
  pickupDate: string | null;
  expectedDeliveryDate: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItemDetail {
  id: string;
  serviceId: string;
  itemName: string;
  quantity: number;
  unit: PricingUnit;
  width: number | null;
  height: number | null;
  calculatedArea: number | null;
  unitPrice: number;
  totalPrice: number;
  notes: string | null;
}

export interface OrderStatusHistoryItem {
  id: string;
  previousStatus: OrderStatus | null;
  newStatus: OrderStatus;
  changedBy: string | null;
  notes: string | null;
  createdAt: string;
}

export interface OrderDetail extends OrderListItem {
  pickupAddress: string | null;
  deliveryAddress: string | null;
  notes: string | null;
  items: OrderItemDetail[];
  history: OrderStatusHistoryItem[];
  paidAmount: number;
}

export interface CustomerOption {
  id: string;
  fullName: string;
  phone: string;
  address: string | null;
}

export interface ServiceOption {
  id: string;
  name: string;
  unit: PricingUnit;
  unitPrice: number;
}
