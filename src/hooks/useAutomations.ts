import { useEffect, useState } from "react";
import { AutomationAction } from "../types/workflow";
import { getAutomations } from "../api/mockApi";

export function useAutomations() {
  const [automations, setAutomations] = useState<AutomationAction[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    getAutomations()
      .then(setAutomations)
      .finally(() => setLoading(false));
  }, []);

  return { automations, loading };
}
