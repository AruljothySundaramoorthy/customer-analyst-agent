# Agent Orchestration Demo

A small TypeScript project showing how one OpenAI agent dynamically chooses among multiple tools.

## Setup

1. Add your OpenAI API key to `.env`:

   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   ```

2. Run the default question:

   ```bash
   npm run dev
   ```

3. Or provide any question:

   ```bash
   npm run dev -- "Who is Customer A?"
   npm run dev -- "Show me Customer A's orders."
   npm run dev -- "How much has Customer A spent?"
   npm run dev -- "Why did Customer A spend more in August than July?"
   npm run dev -- "What is Customer A's email?"
   ```

The console displays each selected tool, its arguments, its result, and the final response. It does not expose private chain-of-thought.

## Where orchestration happens

```text
User question
     ↓
Customer Analyst Agent
     ↓
LLM sees the instructions and available tool definitions
     ↓
LLM selects a tool and supplies validated arguments
     ↓
Local TypeScript tool executes
     ↓
Tool result returns to the LLM
     ↓
LLM either selects another tool or writes the final response
```

There is no application-controlled sequence in `src/index.ts`. The Agents SDK's `run()` loop sends the agent's instructions and tool definitions to the model, executes model-requested tool calls, returns their results, and continues until the model produces a final answer.

### Developer responsibilities

- Define mock data and deterministic business logic.
- Define each tool's name, description, input schema, and implementation.
- Give the agent its instructions and available tools.
- Start the run and display observable outputs.

### LLM decisions at runtime

- Interpret the natural-language question.
- Decide whether any tool is needed.
- Select the relevant tool or tools.
- Supply tool arguments and reuse returned customer IDs.
- Decide when it has enough information to answer.

Tool selection is probabilistic, so the exact calls can vary. Clear descriptions and instructions strongly guide the intended behavior without hard-coding a workflow.
