import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type {
  CustomerOption,
  OrderDetail,
  OrderListItem,
  OrderStatus,
  PaymentStatus,
  ServiceOption,
} from "../types";

export interface OrdersQueryResult {
  orders: OrderListItem[];
  totalCount: number;
  stats: {
    total: number;
    newCount: number;
    inProgressCount: number;
    readyCount: number;
    completedCount: number;
  };
  dataSourceStatus: "live" | "unconfigured" | "error";
}

export async function getCompanyOrders(params: {
  companyId: string | null;
  search?: string;
  status?: string;
  paymentStatus?: string;
  page?: number;
  pageSize?: number;
}): Promise<OrdersQueryResult> {
  const emptyStats = {
    total: 0,
    newCount: 0,
    inProgressCount: 0,
    readyCount: 0,
    completedCount: 0,
  };

  if (!isSupabaseConfigured() || !params.companyId) {
    return {
      orders: [],
      totalCount: 0,
      stats: emptyStats,
      dataSourceStatus: "unconfigured",
    };
  }

  try {
    const supabase = await createSupabaseServerClient();
    const page = Math.max(1, params.page ?? 1);
    const pageSize = Math.min(50, Math.max(1, params.pageSize ?? 20));
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    let query = supabase
      .from("orders")
      .select(
        "id, order_number, customer_id, status, payment_status, subtotal, discount_amount, delivery_fee, total_amount, pickup_date, expected_delivery_date, created_at, updated_at, customers(full_name, phone)",
        { count: "exact" }
      )
      .eq("company_id", params.companyId)
      .order("created_at", { ascending: false })
      .range(from, to);

    if (params.status && params.status !== "all") {
      query = query.eq("status", params.status);
    }
    if (params.paymentStatus && params.paymentStatus !== "all") {
      query = query.eq("payment_status", params.paymentStatus);
    }
    if (params.search && params.search.trim().length > 0) {
      const term = params.search.trim();
      query = query.ilike("order_number", `%${term}%`);
    }

    const { data, count, error } = await query;
    if (error) {
      return {
        orders: [],
        totalCount: 0,
        stats: emptyStats,
        dataSourceStatus: "error",
      };
    }

    const mapped: OrderListItem[] = (data ?? []).map((row: Record<string, unknown>) => {
      const cust = row.customers as { full_name?: string; phone?: string } | null;
      return {
        id: String(row.id),
        orderNumber: String(row.order_number),
        customerId: String(row.customer_id),
        customerName: cust?.full_name ?? "Mijoz",
        customerPhone: cust?.phone ?? "—",
        serviceSummary: "Tozalash xizmati",
        status: row.status as OrderStatus,
        paymentStatus: row.payment_status as PaymentStatus,
        subtotal: Number(row.subtotal ?? 0),
        discountAmount: Number(row.discount_amount ?? 0),
        deliveryFee: Number(row.delivery_fee ?? 0),
        totalAmount: Number(row.total_amount ?? 0),
        pickupDate: row.pickup_date ? String(row.pickup_date) : null,
        expectedDeliveryDate: row.expected_delivery_date
          ? String(row.expected_delivery_date)
          : null,
        createdAt: String(row.created_at),
        updatedAt: String(row.updated_at),
      };
    });

    return {
      orders: mapped,
      totalCount: count ?? mapped.length,
      stats: {
        total: count ?? mapped.length,
        newCount: mapped.filter((o) => o.status === "new").length,
        inProgressCount: mapped.filter((o) =>
          ["confirmed", "pickup_scheduled", "picked_up", "received", "cleaning", "quality_check"].includes(
            o.status
          )
        ).length,
        readyCount: mapped.filter((o) => o.status === "ready").length,
        completedCount: mapped.filter((o) => o.status === "delivered").length,
      },
      dataSourceStatus: "live",
    };
  } catch {
    return {
      orders: [],
      totalCount: 0,
      stats: emptyStats,
      dataSourceStatus: "error",
    };
  }
}

export async function getOrderDetail(params: {
  companyId: string | null;
  orderId: string;
}): Promise<OrderDetail | null> {
  if (!isSupabaseConfigured() || !params.companyId) {
    return null;
  }

  try {
    const supabase = await createSupabaseServerClient();
    const { data: order, error } = await supabase
      .from("orders")
      .select("*, customers(full_name, phone)")
      .eq("company_id", params.companyId)
      .eq("id", params.orderId)
      .maybeSingle();

    if (error || !order) return null;

    const [itemsRes, historyRes, paymentsRes] = await Promise.all([
      supabase
        .from("order_items")
        .select("*")
        .eq("company_id", params.companyId)
        .eq("order_id", params.orderId),
      supabase
        .from("order_status_history")
        .select("*")
        .eq("company_id", params.companyId)
        .eq("order_id", params.orderId)
        .order("created_at", { ascending: false }),
      supabase
        .from("payments")
        .select("amount")
        .eq("company_id", params.companyId)
        .eq("order_id", params.orderId)
        .eq("payment_status", "paid"),
    ]);

    const cust = order.customers as { full_name?: string; phone?: string } | null;
    const paidAmount = (paymentsRes.data ?? []).reduce(
      (sum, p) => sum + Number(p.amount ?? 0),
      0
    );

    return {
      id: String(order.id),
      orderNumber: String(order.order_number),
      customerId: String(order.customer_id),
      customerName: cust?.full_name ?? "Mijoz",
      customerPhone: cust?.phone ?? "—",
      serviceSummary: `${(itemsRes.data ?? []).length} ta xizmat`,
      status: order.status as OrderStatus,
      paymentStatus: order.payment_status as PaymentStatus,
      subtotal: Number(order.subtotal ?? 0),
      discountAmount: Number(order.discount_amount ?? 0),
      deliveryFee: Number(order.delivery_fee ?? 0),
      totalAmount: Number(order.total_amount ?? 0),
      pickupDate: order.pickup_date ? String(order.pickup_date) : null,
      expectedDeliveryDate: order.expected_delivery_date
        ? String(order.expected_delivery_date)
        : null,
      pickupAddress: order.pickup_address ? String(order.pickup_address) : null,
      deliveryAddress: order.delivery_address ? String(order.delivery_address) : null,
      notes: order.notes ? String(order.notes) : null,
      createdAt: String(order.created_at),
      updatedAt: String(order.updated_at),
      paidAmount,
      items: (itemsRes.data ?? []).map((it: Record<string, unknown>) => ({
        id: String(it.id),
        serviceId: String(it.service_id),
        itemName: String(it.item_name),
        quantity: Number(it.quantity),
        unit: it.unit as OrderDetail["items"][number]["unit"],
        width: it.width ? Number(it.width) : null,
        height: it.height ? Number(it.height) : null,
        calculatedArea: it.calculated_area ? Number(it.calculated_area) : null,
        unitPrice: Number(it.unit_price),
        totalPrice: Number(it.total_price),
        notes: it.notes ? String(it.notes) : null,
      })),
      history: (historyRes.data ?? []).map((h: Record<string, unknown>) => ({
        id: String(h.id),
        previousStatus: h.previous_status as OrderStatus | null,
        newStatus: h.new_status as OrderStatus,
        changedBy: h.changed_by ? String(h.changed_by) : null,
        notes: h.notes ? String(h.notes) : null,
        createdAt: String(h.created_at),
      })),
    };
  } catch {
    return null;
  }
}

export async function getOrderFormOptions(companyId: string | null): Promise<{
  customers: CustomerOption[];
  services: ServiceOption[];
}> {
  if (!isSupabaseConfigured() || !companyId) {
    return { customers: [], services: [] };
  }

  try {
    const supabase = await createSupabaseServerClient();
    const [custRes, srvRes] = await Promise.all([
      supabase
        .from("customers")
        .select("id, full_name, phone, address")
        .eq("company_id", companyId)
        .order("full_name")
        .limit(100),
      supabase
        .from("services")
        .select("id, name, service_prices(unit, unit_price, is_active)")
        .eq("company_id", companyId)
        .eq("is_active", true),
    ]);

    const customers: CustomerOption[] = (custRes.data ?? []).map(
      (c: Record<string, unknown>) => ({
        id: String(c.id),
        fullName: String(c.full_name),
        phone: String(c.phone),
        address: c.address ? String(c.address) : null,
      })
    );

    const services: ServiceOption[] = (srvRes.data ?? []).map(
      (s: Record<string, unknown>) => {
        const prices = (s.service_prices as Array<{ unit?: string; unit_price?: number; is_active?: boolean }>) ?? [];
        const activePrice = prices.find((p) => p.is_active) ?? prices[0];
        return {
          id: String(s.id),
          name: String(s.name),
          unit: (activePrice?.unit ?? "sqm") as ServiceOption["unit"],
          unitPrice: Number(activePrice?.unit_price ?? 0),
        };
      }
    );

    return { customers, services };
  } catch {
    return { customers: [], services: [] };
  }
}
