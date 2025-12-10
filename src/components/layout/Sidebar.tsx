import { Node } from "reactflow";

type Props = {
  addNode: (type: string) => void;
};

export default function Sidebar({ addNode }: Props) {
  return (
    <div style={{ padding: 10 }}>
      <h3>Nodes</h3>

      <button onClick={() => addNode("start")}>+ Add START</button>
      <br />
      <button onClick={() => addNode("task")}>+ Add TASK</button>
      <br />
      <button onClick={() => addNode("approval")}>+ Add APPROVAL</button>
      <br />
      <button onClick={() => addNode("automated")}>+ Add AUTOMATED</button>
      <br />
      <button onClick={() => addNode("end")}>+ Add END</button>
    </div>
  );
}
