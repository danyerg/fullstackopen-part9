import { isNotNumber } from './utils.ts';

export interface Result {
  periodLength: number;
  trainingDays: number;
  success: boolean;
  rating: number;
  ratingDescription: string;
  target: number;
  average: number;
}

export const calculateExercises = (dailyExercises: number[], target: number): Result => {
  const periodLength = dailyExercises.length;
  const trainingDays = dailyExercises.filter((day) => day > 0).length;
  const total = dailyExercises.reduce((acc, cur) => acc + cur, 0);
  const average = total / periodLength;
  const success = average >= target;

  const ratio = average / target;
  let rating: number;
  let ratingDescription: string;

  if (ratio >= 1) {
    rating = 3;
    ratingDescription = 'great';
  } else if (ratio >= 0.5) {
    rating = 2;
    ratingDescription = 'not too bad but could be better';
  } else {
    rating = 1;
    ratingDescription = 'bad';
  }

  return {
    periodLength,
    trainingDays,
    success,
    rating,
    ratingDescription,
    target,
    average,
  };
};

const parseExerciseArguments = (
  args: string[]
): { target: number; dailyExercises: number[] } => {
  if (args.length < 4) throw new Error('Not enough arguments');

  const target = Number(args[2]);
  const dailyExercises = args.slice(3).map(Number);

  if (isNotNumber(args[2]) || dailyExercises.some(isNotNumber)) {
    throw new Error('Provided values were not numbers!');
  }

  return { target, dailyExercises };
};

if (process.argv[1] === import.meta.filename) {
  try {
    const { target, dailyExercises } = parseExerciseArguments(process.argv);
    console.log(calculateExercises(dailyExercises, target));
  } catch (error: unknown) {
    let errorMessage = 'Something bad happened.';
    if (error instanceof Error) {
      errorMessage += ' Error: ' + error.message;
    }
    console.log(errorMessage);
  }
}