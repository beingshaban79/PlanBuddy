import { Plan } from './types';

const BASE = process.env.EXPO_PUBLIC_API_BASE_URL || 'http://localhost:8787';

export async function createPlan(
  goal: string,
  horizon: 'today' | 'week'
): Promise<Plan> {
  const resp = await fetch(`${BASE}/plan`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ goal, horizon }),
  });

  if (!resp.ok) {
    const err = await resp.json().catch(() => ({}));
    throw new Error(err.error ?? `HTTP ${resp.status}: Failed to create plan`);
  }

  const data = await resp.json();
  return data as Plan;
}
