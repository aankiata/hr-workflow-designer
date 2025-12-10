import { Handle, NodeProps, Position } from "reactflow";

export function EndNode({ data }: NodeProps) {
  return (
    <div
      style={{
        padding: "8px 12px",
        borderRadius: 999,
        border: "1px solid #f44336",
        background: "#ffebee",
        fontSize: 12,
      }}
    >
      <strong>{data.label || "End"}</strong>
      <Handle type="target" position={Position.Top} />
    </div>
  );
}
