import type { OrderListItem, OrderStatus, PaymentStatus } from "@/features/orders/types";
import type { RevenueSeriesPoint } from "@/features/dashboard/types";
import type { MapMarkerItem } from "@/features/deliveries/components/leaflet-map";

export interface DemoCustomer {
  id: string;
  fullName: string;
  phone: string;
  address: string;
  ordersCount: number;
  totalSpent: number;
  outstanding: number;
}

export interface DemoEmployee {
  id: string;
  fullName: string;
  role: string;
  branch: string;
  activeTasks: number;
  completedTasks: number;
}

export interface DemoPayment {
  id: string;
  orderNumber: string;
  customerName: string;
  amount: number;
  method: "cash" | "card" | "click" | "payme" | "bank_transfer";
  paidAt: string;
}

export interface DemoExpense {
  id: string;
  title: string;
  category: string;
  amount: number;
  incurredAt: string;
}

export interface DemoDelivery {
  id: string;
  orderNumber: string;
  customerName: string;
  type: "pickup" | "delivery";
  address: string;
  courierName: string;
  status: "pending" | "assigned" | "in_transit" | "completed";
  lat: number;
  lng: number;
}

const FIRST_NAMES = ["Azizbek", "Dilnoza", "Sardor", "Nilufar", "Jasur", "Madina", "Bobur", "Zarina"];
const LAST_NAMES = ["Karimov", "Alimova", "Toshmatov", "Rustamova", "Yusupov", "Azizova", "Nazarov", "Xolmatova"];
const DISTRICTS = ["Chilonzor", "Yunusobod", "Mirzo Ulug'bek", "Yakkasaroy", "Shayxontohur", "Mirobod"];
const SERVICES = ["Gilam yuvish (20 m²)", "Parda yuvish (8 kg)", "Yumshoq mebel (3 o'rinli)", "Matras tozalash"];
const STATUSES: OrderStatus[] = [
  "new",
  "confirmed",
  "pickup_scheduled",
  "received",
  "cleaning",
  "quality_check",
  "ready",
  "out_for_delivery",
  "delivered",
];

export function createInitialDemoCustomers(): DemoCustomer[] {
  return Array.from({ length: 85 }, (_, i) => {
    const fn = FIRST_NAMES[i % FIRST_NAMES.length];
    const ln = LAST_NAMES[(i * 3) % LAST_NAMES.length];
    const dist = DISTRICTS[i % DISTRICTS.length];
    return {
      id: `demo-cust-${i + 1}`,
      fullName: `${fn} ${ln} (Namuna)`,
      phone: `+998 00 000 ${String(10 + (i % 89)).padStart(2, "0")} ${String(10 + ((i * 7) % 89)).padStart(2, "0")}`,
      address: `Toshkent, ${dist} tumani`,
      ordersCount: 1 + (i % 4),
      totalSpent: (2 + (i % 5)) * 180000,
      outstanding: i % 5 === 0 ? 150000 : 0,
    };
  });
}

export function createInitialDemoOrders(customers: DemoCustomer[]): OrderListItem[] {
  const baseTime = new Date("2026-12-04T10:00:00+05:00").getTime();
  return Array.from({ length: 150 }, (_, i) => {
    const cust = customers[i % customers.length];
    const status = STATUSES[i % STATUSES.length];
    const paymentStatus: PaymentStatus =
      status === "delivered" ? "paid" : i % 4 === 0 ? "partial" : "unpaid";
    const totalAmount = 180000 + (i % 6) * 90000;
    const createdAt = new Date(baseTime - i * 3600 * 1000 * 4).toISOString();
    return {
      id: `demo-ord-${i + 1}`,
      orderNumber: `CL-${String(1500 - i).padStart(5, "0")}`,
      customerId: cust.id,
      customerName: cust.fullName,
      customerPhone: cust.phone,
      serviceSummary: SERVICES[i % SERVICES.length],
      status,
      paymentStatus,
      subtotal: totalAmount,
      discountAmount: 0,
      deliveryFee: 0,
      totalAmount,
      pickupDate: createdAt,
      expectedDeliveryDate: createdAt,
      createdAt,
      updatedAt: createdAt,
    };
  });
}

export const INITIAL_DEMO_EMPLOYEES: DemoEmployee[] = [
  { id: "emp-1", fullName: "Jasur Toshmatov", role: "Gilam yuvish ustasi", branch: "Chilonzor filiali", activeTasks: 4, completedTasks: 42 },
  { id: "emp-2", fullName: "Madina Azizova", role: "Parda va sifat nazorati", branch: "Chilonzor filiali", activeTasks: 3, completedTasks: 38 },
  { id: "emp-3", fullName: "Bobur Nazarov", role: "Kuryer", branch: "Yunusobod filiali", activeTasks: 5, completedTasks: 61 },
  { id: "emp-4", fullName: "Sardor Alimov", role: "Kuryer", branch: "Chilonzor filiali", activeTasks: 3, completedTasks: 54 },
  { id: "emp-5", fullName: "Dilnoza Rustamova", role: "Operator", branch: "Markaziy ofis", activeTasks: 2, completedTasks: 89 },
  { id: "emp-6", fullName: "Otabek Karimov", role: "Menejer", branch: "Markaziy ofis", activeTasks: 1, completedTasks: 47 },
];

export const INITIAL_DEMO_PAYMENTS: DemoPayment[] = [
  { id: "pay-1", orderNumber: "CL-01500", customerName: "Azizbek Karimov (Namuna)", amount: 360000, method: "click", paidAt: "2026-12-04T09:15:00+05:00" },
  { id: "pay-2", orderNumber: "CL-01499", customerName: "Dilnoza Alimova (Namuna)", amount: 450000, method: "cash", paidAt: "2026-12-04T08:30:00+05:00" },
  { id: "pay-3", orderNumber: "CL-01498", customerName: "Sardor Toshmatov (Namuna)", amount: 270000, method: "payme", paidAt: "2026-12-03T17:45:00+05:00" },
  { id: "pay-4", orderNumber: "CL-01497", customerName: "Nilufar Rustamova (Namuna)", amount: 540000, method: "card", paidAt: "2026-12-03T14:20:00+05:00" },
];

export const INITIAL_DEMO_EXPENSES: DemoExpense[] = [
  { id: "exp-1", title: "Yuvish vositalari (Namuna)", category: "Yuvish vositalari", amount: 420000, incurredAt: "2026-12-04T08:00:00+05:00" },
  { id: "exp-2", title: "Kuryer yoqilg'i xarajati", category: "Transport va yoqilg'i", amount: 180000, incurredAt: "2026-12-03T18:00:00+05:00" },
  { id: "exp-3", title: "Elektr energiyasi", category: "Kommunal", amount: 310000, incurredAt: "2026-12-02T12:00:00+05:00" },
];

export const INITIAL_DEMO_DELIVERIES: DemoDelivery[] = [
  { id: "del-1", orderNumber: "CL-01500", customerName: "Azizbek Karimov (Namuna)", type: "pickup", address: "Toshkent, Chilonzor (Namuna)", courierName: "Bobur Nazarov", status: "assigned", lat: 41.2858, lng: 69.2036 },
  { id: "del-2", orderNumber: "CL-01499", customerName: "Dilnoza Alimova (Namuna)", type: "delivery", address: "Toshkent, Yunusobod (Namuna)", courierName: "Sardor Alimov", status: "in_transit", lat: 41.3645, lng: 69.289 },
  { id: "del-3", orderNumber: "CL-01498", customerName: "Sardor Toshmatov (Namuna)", type: "delivery", address: "Toshkent, Mirzo Ulug'bek (Namuna)", courierName: "Bobur Nazarov", status: "completed", lat: 41.3269, lng: 69.3284 },
];

export const DEMO_REVENUE_SERIES: RevenueSeriesPoint[] = [
  { date: "29 Noy", payments: 2400000, expenses: 850000 },
  { date: "30 Noy", payments: 3100000, expenses: 920000 },
  { date: "1 Dek", payments: 2850000, expenses: 780000 },
  { date: "2 Dek", payments: 3600000, expenses: 1100000 },
  { date: "3 Dek", payments: 4150000, expenses: 950000 },
  { date: "4 Dek", payments: 3800000, expenses: 910000 },
];

export function deliveriesToMarkers(deliveries: DemoDelivery[]): MapMarkerItem[] {
  return deliveries.map((d) => ({
    id: d.id,
    label: `${d.orderNumber} — ${d.customerName}`,
    type: d.type,
    lat: d.lat,
    lng: d.lng,
  }));
}
