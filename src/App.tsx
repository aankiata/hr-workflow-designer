export default function App() {
  return (
    <div style={{ height: "100vh", display: "flex" }}>
      {/* Sidebar */}
      <div
        style={{
          width: 220,
          borderRight: "1px solid #ccc",
          padding: 16,
          boxSizing: "border-box",
        }}
      >
        <h3>Workflow Nodes</h3>
        <ul>
          <li>Start</li>
          <li>Task</li>
          <li>Approval</li>
          <li>Automated</li>
          <li>End</li>
        </ul>
      </div>

      {/* Canvas placeholder */}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 18,
        }}
      >
        Workflow Canvas (prototype)
      </div>
    </div>
  );
}









