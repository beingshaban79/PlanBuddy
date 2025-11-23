import AsyncStorage from '@react-native-async-storage/async-storage';
import { Plan } from './types';

const PLAN_KEY = 'planbuddy_plan';
const COMPLETED_TASKS_KEY = 'planbuddy_completed_tasks';

export async function savePlan(plan: Plan): Promise<void> {
  try {
    await AsyncStorage.setItem(PLAN_KEY, JSON.stringify(plan));
  } catch (error) {
  }
}

export async function loadPlan(): Promise<Plan | null> {
  try {
    const data = await AsyncStorage.getItem(PLAN_KEY);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    return null;
  }
}

export async function saveCompletedTasks(taskIds: string[]): Promise<void> {
  try {
    await AsyncStorage.setItem(COMPLETED_TASKS_KEY, JSON.stringify(taskIds));
  } catch (error) {
  }
}

export async function loadCompletedTasks(): Promise<string[]> {
  try {
    const data = await AsyncStorage.getItem(COMPLETED_TASKS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    return [];
  }
}

export async function clearAllData(): Promise<void> {
  try {
    await AsyncStorage.removeItem(PLAN_KEY);
    await AsyncStorage.removeItem(COMPLETED_TASKS_KEY);
  } catch (error) {
  }
}
