import { Handle, NodeProps, Position } from "reactflow";

export function StartNode({ data }: NodeProps) {
  return (
    <div
      style={{
        padding: "8px 12px",
        borderRadius: 999,
        border: "1px solid #4caf50",
        background: "#e8f5e9",
        fontSize: 12,
      }}
    >
      <strong>{data.label || "Start"}</strong>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}
