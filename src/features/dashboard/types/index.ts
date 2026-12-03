export type DateRangePreset = "today" | "7d" | "30d" | "month" | "custom";

export interface DashboardKpis {
  totalOrders: number;
  newOrders: number;
  inProgressOrders: number;
  completedOrders: number;
  totalCustomers: number;
  receivedPaymentsUzs: number;
  expensesUzs: number;
  netCashResultUzs: number;
}

export interface RevenueSeriesPoint {
  date: string;
  payments: number;
  expenses: number;
}

export interface OrderStatusPoint {
  status: string;
  label: string;
  count: number;
  color: string;
}

export interface RecentOrderRow {
  id: string;
  orderNumber: string;
  customerName: string;
  serviceName: string;
  createdAt: string;
  status: string;
  paymentStatus: string;
  totalAmountUzs: number;
}

export interface ActivityItem {
  id: string;
  action: string;
  description: string;
  createdAt: string;
}

export interface OnboardingChecklist {
  hasCompanyProfile: boolean;
  hasService: boolean;
  hasServicePrice: boolean;
  hasCustomer: boolean;
  hasOrder: boolean;
}

export interface DashboardData {
  kpis: DashboardKpis;
  revenueSeries: RevenueSeriesPoint[];
  orderStatusDistribution: OrderStatusPoint[];
  recentOrders: RecentOrderRow[];
  recentActivity: ActivityItem[];
  checklist: OnboardingChecklist;
  canViewFinance: boolean;
  dataSourceStatus: "live" | "unconfigured" | "error";
}
