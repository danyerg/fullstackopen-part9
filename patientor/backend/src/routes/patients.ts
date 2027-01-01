import express, { type Request, type Response, type NextFunction } from 'express';
import { v1 as uuid } from 'uuid';
import { z } from 'zod';
import patients from '../../data/patients.ts';
import {
  NewEntrySchema,
  NewPatientSchema,
  type NewEntry,
  type NewPatient,
  type NonSensitivePatient,
  type Patient,
} from '../types.ts';

const router = express.Router();

router.get('/', (_req, res: Response<NonSensitivePatient[]>) => {
  const nonSensitive = patients.map(
    ({ id, name, dateOfBirth, gender, occupation }) => ({
      id,
      name,
      dateOfBirth,
      gender,
      occupation,
    })
  );

  res.send(nonSensitive);
});

router.get('/:id', (req: Request<{ id: string }>, res: Response<Patient>) => {
  const patient = patients.find((p) => p.id === req.params.id);

  if (!patient) {
    return res.status(404).end();
  }

  return res.json(patient);
});

const newPatientParser = (req: Request, _res: Response, next: NextFunction) => {
  try {
    NewPatientSchema.parse(req.body);
    next();
  } catch (error: unknown) {
    next(error);
  }
};

const newEntryParser = (req: Request, _res: Response, next: NextFunction) => {
  try {
    NewEntrySchema.parse(req.body);
    next();
  } catch (error: unknown) {
    next(error);
  }
};

const errorMiddleware = (
  error: unknown,
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  if (error instanceof z.ZodError) {
    res.status(400).send({ error: error.issues });
  } else {
    next(error);
  }
};

router.post(
  '/',
  newPatientParser,
  (req: Request<unknown, unknown, NewPatient>, res: Response<Patient>) => {
    const newPatient: Patient = {
      ...req.body,
      id: uuid(),
      entries: [],
    };

    patients.push(newPatient);
    res.status(200).json(newPatient);
  }
);

router.post(
  '/:id/entries',
  newEntryParser,
  (
    req: Request<{ id: string }, unknown, NewEntry>,
    res: Response<Patient>
  ) => {
    const patient = patients.find((p) => p.id === req.params.id);

    if (!patient) {
      return res.status(404).end();
    }

    const entry = {
      ...req.body,
      id: uuid(),
    };

    patient.entries.push(entry);
    return res.status(200).json(patient);
  }
);

router.use(errorMiddleware);

export default router;