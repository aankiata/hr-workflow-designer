import { Handle, NodeProps, Position } from "reactflow";

export function ApprovalNode({ data }: NodeProps) {
  return (
    <div
      style={{
        padding: "8px 12px",
        borderRadius: 8,
        border: "1px solid #ff9800",
        background: "#fff3e0",
        fontSize: 12,
      }}
    >
      <strong>{data.label || "Approval"}</strong>
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}
