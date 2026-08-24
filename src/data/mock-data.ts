export type Customer = {
  id: string;
  name: string;
  email: string;
};

export type OrderStatus = "COMPLETED" | "CANCELLED";

export type Order = {
  id: string;
  customerId: string;
  amount: number;
  status: OrderStatus;
  date: string;
};

export const customers: Customer[] = [
  { id: "C001", name: "Customer A", email: "customer.a@example.com" },
  { id: "C002", name: "Customer B", email: "customer.b@example.com" },
];

export const orders: Order[] = [
  { id: "O001", customerId: "C001", amount: 700, status: "COMPLETED", date: "2026-06-18" },
  { id: "O002", customerId: "C001", amount: 1000, status: "COMPLETED", date: "2026-07-04" },
  { id: "O003", customerId: "C001", amount: 1500, status: "COMPLETED", date: "2026-07-22" },
  { id: "O004", customerId: "C001", amount: 3200, status: "COMPLETED", date: "2026-08-03" },
  { id: "O005", customerId: "C001", amount: 1800, status: "COMPLETED", date: "2026-08-10" },
  { id: "O006", customerId: "C001", amount: 900, status: "CANCELLED", date: "2026-08-15" },
  { id: "O007", customerId: "C002", amount: 450, status: "COMPLETED", date: "2026-06-11" },
  { id: "O008", customerId: "C002", amount: 1250, status: "COMPLETED", date: "2026-07-19" },
  { id: "O009", customerId: "C002", amount: 600, status: "CANCELLED", date: "2026-08-02" },
  { id: "O010", customerId: "C002", amount: 2100, status: "COMPLETED", date: "2026-08-20" },
];
