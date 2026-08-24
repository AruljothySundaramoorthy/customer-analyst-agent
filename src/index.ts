import "dotenv/config";
import { run } from "@openai/agents";

import { customerAnalystAgent } from "./agents/customer-analyst.agent.js";

const defaultQuestion =
  "How much has Arul spent and how many orders has he placed?";
const question = process.argv.slice(2).join(" ").trim() || defaultQuestion;

if (!process.env.OPENAI_API_KEY) {
  throw new Error(
    "OPENAI_API_KEY is missing. Copy .env.example to .env and add your API key.",
  );
}

console.log("QUESTION:", question);

const result = await run(customerAnalystAgent, question);

console.log("\nFINAL RESPONSE:");
console.log(result.finalOutput);
