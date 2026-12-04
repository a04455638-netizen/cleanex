"use client";

import * as React from "react";
import {
  createInitialDemoCustomers,
  createInitialDemoOrders,
  INITIAL_DEMO_DELIVERIES,
  INITIAL_DEMO_EMPLOYEES,
  INITIAL_DEMO_EXPENSES,
  INITIAL_DEMO_PAYMENTS,
  type DemoCustomer,
  type DemoDelivery,
  type DemoEmployee,
  type DemoExpense,
  type DemoPayment,
} from "../data/fixtures";
import type { OrderListItem, OrderStatus } from "@/features/orders/types";

interface DemoContextValue {
  customers: DemoCustomer[];
  orders: OrderListItem[];
  employees: DemoEmployee[];
  payments: DemoPayment[];
  expenses: DemoExpense[];
  deliveries: DemoDelivery[];
  addDemoOrder: (input: {
    customerName: string;
    serviceSummary: string;
    totalAmount: number;
  }) => void;
  updateDemoOrderStatus: (orderId: string, nextStatus: OrderStatus) => void;
  addDemoPayment: (input: {
    orderNumber: string;
    customerName: string;
    amount: number;
    method: DemoPayment["method"];
  }) => void;
  addDemoExpense: (input: { title: string; category: string; amount: number }) => void;
  resetDemo: () => void;
}

const DemoContext = React.createContext<DemoContextValue | null>(null);

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [customers, setCustomers] = React.useState<DemoCustomer[]>(() =>
    createInitialDemoCustomers()
  );
  const [orders, setOrders] = React.useState<OrderListItem[]>(() =>
    createInitialDemoOrders(createInitialDemoCustomers())
  );
  const [employees] = React.useState<DemoEmployee[]>(INITIAL_DEMO_EMPLOYEES);
  const [payments, setPayments] = React.useState<DemoPayment[]>(INITIAL_DEMO_PAYMENTS);
  const [expenses, setExpenses] = React.useState<DemoExpense[]>(INITIAL_DEMO_EXPENSES);
  const [deliveries, setDeliveries] = React.useState<DemoDelivery[]>(
    INITIAL_DEMO_DELIVERIES
  );

  function addDemoOrder(input: {
    customerName: string;
    serviceSummary: string;
    totalAmount: number;
  }) {
    const now = new Date().toISOString();
    const nextNum = 1501 + orders.length - 150;
    const newOrder: OrderListItem = {
      id: `demo-ord-${Date.now()}`,
      orderNumber: `CL-${String(nextNum).padStart(5, "0")}`,
      customerId: customers[0]?.id ?? "demo-cust-1",
      customerName: input.customerName || "Yangi Demo Mijoz",
      customerPhone: "+998 00 000 00 00",
      serviceSummary: input.serviceSummary,
      status: "new",
      paymentStatus: "unpaid",
      subtotal: input.totalAmount,
      discountAmount: 0,
      deliveryFee: 0,
      totalAmount: input.totalAmount,
      pickupDate: now,
      expectedDeliveryDate: now,
      createdAt: now,
      updatedAt: now,
    };
    setOrders((prev) => [newOrder, ...prev]);
  }

  function updateDemoOrderStatus(orderId: string, nextStatus: OrderStatus) {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o))
    );
  }

  function addDemoPayment(input: {
    orderNumber: string;
    customerName: string;
    amount: number;
    method: DemoPayment["method"];
  }) {
    setPayments((prev) => [
      {
        id: `pay-${Date.now()}`,
        orderNumber: input.orderNumber,
        customerName: input.customerName,
        amount: input.amount,
        method: input.method,
        paidAt: new Date().toISOString(),
      },
      ...prev,
    ]);
  }

  function addDemoExpense(input: { title: string; category: string; amount: number }) {
    setExpenses((prev) => [
      {
        id: `exp-${Date.now()}`,
        title: input.title,
        category: input.category,
        amount: input.amount,
        incurredAt: new Date().toISOString(),
      },
      ...prev,
    ]);
  }

  function resetDemo() {
    const freshCust = createInitialDemoCustomers();
    setCustomers(freshCust);
    setOrders(createInitialDemoOrders(freshCust));
    setPayments(INITIAL_DEMO_PAYMENTS);
    setExpenses(INITIAL_DEMO_EXPENSES);
    setDeliveries(INITIAL_DEMO_DELIVERIES);
  }

  return (
    <DemoContext.Provider
      value={{
        customers,
        orders,
        employees,
        payments,
        expenses,
        deliveries,
        addDemoOrder,
        updateDemoOrderStatus,
        addDemoPayment,
        addDemoExpense,
        resetDemo,
      }}
    >
      {children}
    </DemoContext.Provider>
  );
}

export function useDemoStore() {
  const ctx = React.useContext(DemoContext);
  if (!ctx) {
    throw new Error("useDemoStore must be used inside DemoProvider");
  }
  return ctx;
}
