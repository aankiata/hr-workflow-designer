import { Handle, NodeProps, Position } from "reactflow";

export function TaskNode({ data }: NodeProps) {
  return (
    <div
      style={{
        padding: "8px 12px",
        borderRadius: 8,
        border: "1px solid #1976d2",
        background: "#e3f2fd",
        fontSize: 12,
      }}
    >
      <strong>{data.label || "Task"}</strong>
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}
