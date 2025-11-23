export type Priority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  dueDate: string; // YYYY-MM-DD
  priority: Priority;
  notes?: string;
  emoji?: string;
  completed?: boolean;
}

export interface Plan {
  tasks: Task[];
}

export interface PlanContextType {
  plan: Plan | null;
  completedTasks: Set<string>;
  loading: boolean;
  error: string | null;
  createPlan: (goal: string, horizon: 'today' | 'week') => Promise<void>;
  toggleTaskComplete: (taskId: string) => Promise<void>;
  clearPlan: () => Promise<void>;
}
