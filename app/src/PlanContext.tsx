import React, { createContext, useContext, useEffect, useState } from 'react';
import { Plan, PlanContextType, Task } from './types';
import { createPlan as apiCreatePlan } from './api';
import {
  savePlan,
  loadPlan,
  saveCompletedTasks,
  loadCompletedTasks,
  clearAllData,
} from './storage';

const PlanContext = createContext<PlanContextType | undefined>(undefined);

export const PlanProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [plan, setPlan] = useState<Plan | null>(null);
  const [completedTasks, setCompletedTasks] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load persisted data on mount
  useEffect(() => {
    const initializeData = async () => {
      try {
        const savedPlan = await loadPlan();
        if (savedPlan) {
          setPlan(savedPlan);
        }
      } catch (err) {
      }

      try {
        const savedCompleted = await loadCompletedTasks();
        if (savedCompleted.length > 0) {
          setCompletedTasks(new Set(savedCompleted));
        }
      } catch (err) {
      }
    };

    initializeData();
  }, []);

  const createPlan = async (goal: string, horizon: 'today' | 'week') => {
    setLoading(true);
    setError(null);

    try {
      const newPlan = await apiCreatePlan(goal, horizon);

      // Add completed flag to tasks
      const tasksWithCompleted: Task[] = newPlan.tasks.map((task) => ({
        ...task,
        completed: false,
      }));

      const planWithCompleted: Plan = {
        tasks: tasksWithCompleted,
      };

      setPlan(planWithCompleted);
      setCompletedTasks(new Set());

      // Persist to storage
      await Promise.all([
        savePlan(planWithCompleted),
        saveCompletedTasks([]),
      ]);
    } catch (err: any) {
      const errorMsg = err?.message || 'Failed to create plan';
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const toggleTaskComplete = async (taskId: string) => {
    const newCompleted = new Set(completedTasks);

    if (newCompleted.has(taskId)) {
      newCompleted.delete(taskId);
    } else {
      newCompleted.add(taskId);
    }

    setCompletedTasks(newCompleted);

    // Persist to storage
    try {
      await saveCompletedTasks(Array.from(newCompleted));
    } catch (err) {
    }
  };

  const clearPlan = async () => {
    setPlan(null);
    setCompletedTasks(new Set());
    setError(null);

    try {
      await clearAllData();
    } catch (err) {
    }
  };

  const value: PlanContextType = {
    plan,
    completedTasks,
    loading,
    error,
    createPlan,
    toggleTaskComplete,
    clearPlan,
  };

  return (
    <PlanContext.Provider value={value}>{children}</PlanContext.Provider>
  );
};

export const usePlan = (): PlanContextType => {
  const context = useContext(PlanContext);
  if (!context) {
    throw new Error('usePlan must be used within PlanProvider');
  }
  return context;
};
