import { Handle, NodeProps, Position } from "reactflow";

export function AutomatedStepNode({ data }: NodeProps) {
  return (
    <div
      style={{
        padding: "8px 12px",
        borderRadius: 8,
        border: "1px dashed #9c27b0",
        background: "#f3e5f5",
        fontSize: 12,
      }}
    >
      <strong>{data.label || "Automated Step"}</strong>
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}
