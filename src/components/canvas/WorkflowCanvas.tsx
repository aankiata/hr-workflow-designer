import React from "react";
import ReactFlow, { Background, Controls } from "reactflow";
import "reactflow/dist/style.css";

export default function WorkflowCanvas() {
  return (
    <ReactFlow fitView>
      <Background />
      <Controls />
    </ReactFlow>
  );
}






