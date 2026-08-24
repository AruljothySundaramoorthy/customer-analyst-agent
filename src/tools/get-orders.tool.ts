import { tool } from "@openai/agents";
import { z } from "zod";

import { orders } from "../data/mock-data.js";
import { logToolExecution } from "./tool-logger.js";

export const getOrders = tool({
  name: "getOrders",
  description:
    "Return every individual order for a known customer ID. Use this when the user needs order dates, amounts, statuses, or an explanation based on order-level details.",
  parameters: z.object({
    customerId: z.string().min(1).describe("A customer ID returned by getCustomer"),
  }),
  async execute({ customerId }) {
    const customerOrders = orders.filter(
      (order) => order.customerId === customerId,
    );

    logToolExecution("getOrders", { customerId }, customerOrders);
    return customerOrders;
  },
});
