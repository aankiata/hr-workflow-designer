export type NodeKind =
  | "start"
  | "task"
  | "approval"
  | "automated"
  | "end";

export interface BaseNodeData {
  id: string;          // react-flow node id
  type: NodeKind;
  label: string;
}

export interface StartNodeData extends BaseNodeData {
  type: "start";
  metadata: Record<string, string>;
}

export interface TaskNodeData extends BaseNodeData {
  type: "task";
  description?: string;
  assignee?: string;
  dueDate?: string;
  customFields: Record<string, string>;
}

export interface ApprovalNodeData extends BaseNodeData {
  type: "approval";
  approverRole: string;
  autoApproveThreshold?: number;
}

export interface AutomationAction {
  id: string;
  label: string;
  params: string[];
}

export interface AutomatedStepNodeData extends BaseNodeData {
  type: "automated";
  actionId?: string;
  actionParams: Record<string, string>;
}

export interface EndNodeData extends BaseNodeData {
  type: "end";
  endMessage?: string;
  summaryFlag: boolean;
}

export type WorkflowNodeData =
  | StartNodeData
  | TaskNodeData
  | ApprovalNodeData
  | AutomatedStepNodeData
  | EndNodeData;

export interface SimulationResultStep {
  nodeId: string;
  nodeLabel: string;
  status: "success" | "error";
  message: string;
}

export interface SimulationResult {
  steps: SimulationResultStep[];
  valid: boolean;
  errors?: string[];
}
