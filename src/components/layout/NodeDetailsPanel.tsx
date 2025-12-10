export default function NodeDetailsPanel(props: { selectedNode: any }) {
  return (
    <div
      style={{
        padding: "1rem",
        borderLeft: "1px solid #ddd",
        height: "100%",
        boxSizing: "border-box",
      }}
    >
      <h3 style={{ marginTop: 0 }}>Node details (temp)</h3>

      {props.selectedNode ? (
        <pre style={{ fontSize: 11 }}>
          {JSON.stringify(props.selectedNode, null, 2)}
        </pre>
      ) : (
        <p>Select a node on the canvas.</p>
      )}
    </div>
  );
}
