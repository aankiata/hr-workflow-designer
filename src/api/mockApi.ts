import { Edge, Node } from "reactflow";

export async function simulateWorkflow(
  nodes: Node[],
  edges: Edge[]
): Promise<any> {
  // fake delay so it feels like an API
  await new Promise((r) => setTimeout(r, 300));

  const errors: string[] = [];
  const startNodes = nodes.filter((n) => n.type === "start");

  if (startNodes.length === 0) errors.push("No Start node found");
  if (startNodes.length > 1) errors.push("More than one Start node found");

  const steps = nodes.map((n) => ({
    nodeId: n.id,
    nodeLabel: (n.data as any)?.label ?? n.id,
    status: errors.length ? "error" : "success",
    message: errors.length
      ? "Skipped due to validation errors"
      : `Executed node of type ${n.type}`,
  }));

  return {
    valid: errors.length === 0,
    errors: errors.length ? errors : undefined,
    steps,
  };
}

