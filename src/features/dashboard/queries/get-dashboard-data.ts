import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { DashboardData, DateRangePreset } from "../types";

const FINANCE_ROLES = new Set(["company_owner", "manager"]);

const emptyDashboardData = (canViewFinance: boolean, status: "unconfigured" | "error"): DashboardData => ({
  kpis: {
    totalOrders: 0,
    newOrders: 0,
    inProgressOrders: 0,
    completedOrders: 0,
    totalCustomers: 0,
    receivedPaymentsUzs: 0,
    expensesUzs: 0,
    netCashResultUzs: 0,
  },
  revenueSeries: [],
  orderStatusDistribution: [],
  recentOrders: [],
  recentActivity: [],
  checklist: {
    hasCompanyProfile: false,
    hasService: false,
    hasServicePrice: false,
    hasCustomer: false,
    hasOrder: false,
  },
  canViewFinance,
  dataSourceStatus: status,
});

export async function getDashboardData(params: {
  companyId: string | null;
  role: string;
  range?: DateRangePreset;
}): Promise<DashboardData> {
  const canViewFinance = FINANCE_ROLES.has(params.role);

  if (!isSupabaseConfigured() || !params.companyId) {
    return emptyDashboardData(canViewFinance, "unconfigured");
  }

  try {
    const supabase = await createSupabaseServerClient();
    const companyId = params.companyId;

    const [ordersRes, customersRes, servicesRes, pricesRes] = await Promise.all([
      supabase
        .from("orders")
        .select("id, order_number, status, payment_status, total_amount, created_at, customers(full_name), order_items(item_name)")
        .eq("company_id", companyId)
        .order("created_at", { ascending: false })
        .limit(50),
      supabase
        .from("customers")
        .select("id", { count: "exact", head: true })
        .eq("company_id", companyId),
      supabase
        .from("services")
        .select("id", { count: "exact", head: true })
        .eq("company_id", companyId),
      supabase
        .from("service_prices")
        .select("id", { count: "exact", head: true })
        .eq("company_id", companyId),
    ]);

    const orders = ordersRes.data ?? [];
    const totalOrders = orders.length;
    const newOrders = orders.filter((o) => o.status === "new").length;
    const completedOrders = orders.filter((o) => o.status === "delivered").length;
    const inProgressOrders = orders.filter(
      (o) => !["new", "delivered", "cancelled"].includes(o.status)
    ).length;

    let receivedPaymentsUzs = 0;
    let expensesUzs = 0;

    if (canViewFinance) {
      const [payRes, expRes] = await Promise.all([
        supabase
          .from("payments")
          .select("amount")
          .eq("company_id", companyId)
          .eq("payment_status", "paid"),
        supabase
          .from("expenses")
          .select("amount")
          .eq("company_id", companyId),
      ]);
      receivedPaymentsUzs = (payRes.data ?? []).reduce((s, p) => s + Number(p.amount || 0), 0);
      expensesUzs = (expRes.data ?? []).reduce((s, e) => s + Number(e.amount || 0), 0);
    }

    return {
      kpis: {
        totalOrders,
        newOrders,
        inProgressOrders,
        completedOrders,
        totalCustomers: customersRes.count ?? 0,
        receivedPaymentsUzs,
        expensesUzs,
        netCashResultUzs: receivedPaymentsUzs - expensesUzs,
      },
      revenueSeries: [],
      orderStatusDistribution: [],
      recentOrders: orders.slice(0, 8).map((o: Record<string, unknown>) => {
        const cust = o.customers as { full_name?: string } | null;
        const items = (o.order_items as Array<{ item_name?: string }>) ?? [];
        return {
          id: String(o.id),
          orderNumber: String(o.order_number),
          customerName: cust?.full_name ?? "Mijoz",
          serviceName: items[0]?.item_name ?? "Tozalash xizmati",
          createdAt: String(o.created_at),
          status: String(o.status),
          paymentStatus: String(o.payment_status),
          totalAmountUzs: Number(o.total_amount ?? 0),
        };
      }),
      recentActivity: [],
      checklist: {
        hasCompanyProfile: true,
        hasService: (servicesRes.count ?? 0) > 0,
        hasServicePrice: (pricesRes.count ?? 0) > 0,
        hasCustomer: (customersRes.count ?? 0) > 0,
        hasOrder: totalOrders > 0,
      },
      canViewFinance,
      dataSourceStatus: "live",
    };
  } catch {
    return emptyDashboardData(canViewFinance, "error");
  }
}
