import { tool } from "@openai/agents";
import { z } from "zod";

import { orders } from "../data/mock-data.js";
import { logToolExecution } from "./tool-logger.js";

export const getOrderStats = tool({
  name: "getOrderStats",
  description:
    "Calculate summary statistics for a known customer ID: order count, completed spending, average completed order value, status counts, and completed spending by month. Use for totals, averages, comparisons, or spending analysis.",
  parameters: z.object({
    customerId: z.string().min(1).describe("A customer ID returned by getCustomer"),
  }),
  async execute({ customerId }) {
    const customerOrders = orders.filter(
      (order) => order.customerId === customerId,
    );
    const completed = customerOrders.filter(
      (order) => order.status === "COMPLETED",
    );
    const totalSpent = completed.reduce((sum, order) => sum + order.amount, 0);
    const monthlySpending = completed.reduce<Record<string, number>>(
      (totals, order) => {
        const month = order.date.slice(0, 7);
        totals[month] = (totals[month] ?? 0) + order.amount;
        return totals;
      },
      {},
    );

    const stats = {
      totalOrders: customerOrders.length,
      totalSpent,
      averageOrderValue:
        completed.length === 0 ? 0 : Number((totalSpent / completed.length).toFixed(2)),
      completedOrders: completed.length,
      cancelledOrders: customerOrders.length - completed.length,
      monthlySpending,
    };

    logToolExecution("getOrderStats", { customerId }, stats);
    return stats;
  },
});
