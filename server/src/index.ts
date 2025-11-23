import 'dotenv/config';
import express, { Request, Response } from 'express';
import cors from 'cors';
import { GoogleGenerativeAI } from '@google/generative-ai';

const app = express();
app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

interface TaskRequest {
  goal?: string;
  horizon?: 'today' | 'week';
}

interface Task {
  id: string;
  title: string;
  dueDate: string;
  priority: 'low' | 'medium' | 'high';
  notes?: string;
  emoji?: string;
}

interface PlanResponse {
  tasks: Task[];
}

// Validate JSON response from Gemini
function validatePlanResponse(data: any): data is PlanResponse {
  if (!data || typeof data !== 'object') return false;
  if (!Array.isArray(data.tasks)) return false;

  return data.tasks.every(
    (task: any) =>
      typeof task.id === 'string' &&
      typeof task.title === 'string' &&
      typeof task.dueDate === 'string' &&
      /^\d{4}-\d{2}-\d{2}$/.test(task.dueDate) &&
      ['low', 'medium', 'high'].includes(task.priority) &&
      (task.notes === undefined || typeof task.notes === 'string') &&
      (task.emoji === undefined || typeof task.emoji === 'string')
  );
}

app.post('/plan', async (req: Request, res: Response) => {
  try {
    const { goal, horizon } = req.body as TaskRequest;

    if (!goal || !horizon) {
      return res.status(400).json({ error: 'goal and horizon are required' });
    }

    if (!['today', 'week'].includes(horizon)) {
      return res.status(400).json({ error: 'horizon must be "today" or "week"' });
    }

    const horizonText = horizon === 'today' ? 'end of today' : 'end of this week';

    const prompt = `You are a helpful planning assistant. Create a concise, actionable task plan for the goal: "${goal}". 
Spread tasks between now and the ${horizonText}. 
Keep 4–10 tasks max. 
Include realistic due dates.

Return ONLY valid JSON matching this exact structure (no markdown, no extra text):
{
  "tasks": [
    {
      "id": "unique_string_id",
      "title": "task title",
      "dueDate": "YYYY-MM-DD",
      "priority": "low|medium|high",
      "notes": "optional notes",
      "emoji": "optional emoji"
    }
  ]
}`;

    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();

    // Extract JSON from response (handle potential markdown code blocks)
    let jsonText = responseText;
    const jsonMatch = responseText.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
    if (jsonMatch) {
      jsonText = jsonMatch[1];
    }

    let data: any;
    try {
      data = JSON.parse(jsonText);
    } catch (parseError) {
      return res.status(502).json({
        error: 'Model returned invalid JSON',
        raw: jsonText,
      });
    }

    if (!validatePlanResponse(data)) {
      return res.status(502).json({
        error: 'Model returned invalid plan structure',
        raw: data,
      });
    }

    return res.json(data);
  } catch (err: any) {
    res.status(500).json({
      error: 'Server error',
      detail: err?.message || 'Unknown error',
    });
  }
});

app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok' });
});

const port = process.env.PORT ?? 8787;
app.listen(port, () => {
});
