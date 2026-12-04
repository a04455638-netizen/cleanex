export interface PaymentRecord {
  amount: number;
  status: "unpaid" | "partial" | "paid" | "refunded";
  reversedAmount?: number;
}

export interface ExpenseRecord {
  amount: number;
  correctedAmount?: number;
}

export function calculateNetReceivedPayments(payments: PaymentRecord[]): number {
  return payments.reduce((sum, p) => {
    if (p.status !== "paid") return sum;
    const net = Math.max(0, Math.round(p.amount) - Math.round(p.reversedAmount ?? 0));
    return sum + net;
  }, 0);
}

export function calculateNetExpenses(expenses: ExpenseRecord[]): number {
  return expenses.reduce((sum, e) => {
    const net = Math.max(0, Math.round(e.amount) - Math.round(e.correctedAmount ?? 0));
    return sum + net;
  }, 0);
}

export function calculateNetCashFlow(receivedPayments: number, netExpenses: number): number {
  return Math.round(receivedPayments) - Math.round(netExpenses);
}

export function calculateOutstandingBalance(
  orderTotal: number,
  confirmedPayments: number
): number {
  return Math.max(0, Math.round(orderTotal) - Math.round(confirmedPayments));
}

export function calculateAverageOrderValue(
  totalOrderValue: number,
  orderCount: number
): number {
  if (orderCount <= 0) return 0;
  return Math.round(totalOrderValue / orderCount);
}

/**
 * Prevents CSV formula injection by prefixing cells starting with =, +, -, @, \t, or \r.
 */
export function sanitizeCsvCell(value: string | number): string {
  const str = String(value);
  const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${safe.replace(/"/g, '""')}"`;
}
