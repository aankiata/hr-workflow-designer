import { useCallback, useState } from "react";
import {
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
} from "reactflow";

// simple string type for now to avoid TS issues
type NodeKind = "start" | "task" | "approval" | "automated" | "end";

let idCounter = 1;
const getId = () => `node-${idCounter++}`;

export function useWorkflow() {
  const [nodes, setNodes] = useState<any[]>([]);
  const [edges, setEdges] = useState<any[]>([]);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  const onNodesChange = useCallback(
    (changes: any[]) => {
      setNodes((nds) => applyNodeChanges(changes, nds));
    },
    []
  );

  const onEdgesChange = useCallback(
    (changes: any[]) => {
      setEdges((eds) => applyEdgeChanges(changes, eds));
    },
    []
  );

  const onConnect = useCallback((connection: any) => {
    setEdges((eds) => addEdge(connection, eds));
  }, []);

  const addNode = useCallback((type: NodeKind | string) => {
    const id = getId();
    const position = { x: 250, y: 100 };

    const data = {
      id,
      type,
      label: String(type).toUpperCase() + " " + (idCounter - 1),
    };

    const node = {
      id,
      type,
      position,
      data,
    };

    setNodes((prev) => [...prev, node]);
  }, []);

  const selectNode = (id: string | null) => setSelectedNodeId(id);

  const updateNodeData = (id: string, partialData: any) => {
    setNodes((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, data: { ...(n.data as any), ...partialData } } : n
      )
    );
  };

  const deleteSelected = () => {
    if (!selectedNodeId) return;

    setNodes((prev) => prev.filter((n) => n.id !== selectedNodeId));
    setEdges((prev) =>
      prev.filter(
        (e) => e.source !== selectedNodeId && e.target !== selectedNodeId
      )
    );
    setSelectedNodeId(null);
  };

  return {
    nodes,
    edges,
    selectedNodeId,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    selectNode,
    updateNodeData,
    deleteSelected,
  };
}

