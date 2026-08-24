export function logToolExecution(
  toolName: string,
  input: unknown,
  result: unknown,
): void {
  console.log(`\n[TOOL] ${toolName}`);
  console.log("INPUT:", JSON.stringify(input, null, 2));
  console.log("RESULT:", JSON.stringify(result, null, 2));
}
