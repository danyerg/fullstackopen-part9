import express from 'express';
import type { Request, Response } from 'express';
import { calculateBmi } from './bmiCalculator.ts';
import { calculateExercises } from './exerciseCalculator.ts';
import { isNotNumber } from './utils.ts';

const app = express();
app.use(express.json());

app.get('/hello', (_req: Request, res: Response) => {
  res.send('Hello Full Stack!');
});

app.get('/bmi', (req: Request, res: Response) => {
  const { height, weight } = req.query;

  if (
    typeof height !== 'string' ||
    typeof weight !== 'string' ||
    isNotNumber(height) ||
    isNotNumber(weight)
  ) {
    return res.status(400).json({ error: 'malformatted parameters' });
  }

  const h = Number(height);
  const w = Number(weight);

  return res.json({
    weight: w,
    height: h,
    bmi: calculateBmi(h, w),
  });
});

app.post('/exercises', (req: Request, res: Response) => {
   
  const body: unknown = req.body;

  if (typeof body !== 'object' || body === null) {
    return res.status(400).json({ error: 'parameters missing' });
  }

  const { daily_exercises, target } = body as Record<string, unknown>;

  if (daily_exercises === undefined || target === undefined) {
    return res.status(400).json({ error: 'parameters missing' });
  }

  if (!Array.isArray(daily_exercises) || isNotNumber(target)) {
    return res.status(400).json({ error: 'malformatted parameters' });
  }

  const arr = daily_exercises as unknown[];

  if (arr.some((v) => isNotNumber(v))) {
    return res.status(400).json({ error: 'malformatted parameters' });
  }

  const result = calculateExercises(arr.map(Number), Number(target));
  return res.json(result);
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});