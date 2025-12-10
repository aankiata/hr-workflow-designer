import React, { useState } from "react";
import { simulateWorkflow } from "../../api/mockApi";

type Props = {
  nodes: any[];
  edges: any[];
};

const SandboxPanel: React.FC<Props> = ({ nodes, edges }) => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any | null>(null);

  const handleRun = async () => {
    setLoading(true);
    const res = await simulateWorkflow(nodes as any, edges as any);
    setResult(res);
    setLoading(false);
  };

  return (
    <div
      style={{
        padding: "0.75rem",
        borderTop: "1px solid #ddd",
        height: 220,
        boxSizing: "border-box",
        fontSize: 12,
        overflow: "auto",
      }}
    >
      <button onClick={handleRun} disabled={loading}>
        {loading ? "Simulating..." : "Run Simulation"}
      </button>

      {result ? (
        <div style={{ marginTop: "0.75rem" }}>
          {!result.valid && (
            <div style={{ color: "red", marginBottom: "0.5rem" }}>
              <strong>Validation errors:</strong>
              <ul>
                {result.errors?.map((e: string) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </div>
          )}

          <h4>Execution steps</h4>
          <ol>
            {result.steps.map((s: any) => (
              <li key={s.nodeId}>
                [{s.status.toUpperCase()}] {s.nodeLabel}: {s.message}
              </li>
            ))}
          </ol>

          <h4 style={{ marginTop: "0.75rem" }}>Workflow JSON</h4>
          <pre
            style={{
              background: "#f5f5f5",
              padding: "0.5rem",
              fontSize: 11,
            }}
          >
            {JSON.stringify({ nodes, edges }, null, 2)}
          </pre>
        </div>
      ) : (
        <p style={{ marginTop: "0.5rem" }}>
          Click "Run Simulation" to test the current workflow.
        </p>
      )}
    </div>
  );
};

export default SandboxPanel;


