import { tool } from "@openai/agents";
import { z } from "zod";

import { customers } from "../data/mock-data.js";
import { logToolExecution } from "./tool-logger.js";

export const getCustomer = tool({
  name: "getCustomer",
  description:
    "Find a customer by name and return the customer's id, name, and email. Use this before customer-id-based tools when the user supplies only a name. Never guess a customer ID.",
  parameters: z.object({
    name: z.string().min(1).describe("The customer's name, for example Customer A"),
  }),
  async execute({ name }) {
    const customer =
      customers.find(
        (candidate) => candidate.name.toLowerCase() === name.trim().toLowerCase(),
      ) ?? null;

    logToolExecution("getCustomer", { name }, customer);
    return customer;
  },
});
