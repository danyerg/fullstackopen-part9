import type { Entry, HealthCheckRating } from '../types';

const assertNever = (value: never): never => {
  throw new Error(`Unhandled entry type: ${JSON.stringify(value)}`);
};

const healthRatingLabel: Record<HealthCheckRating, string> = {
  0: 'Healthy',
  1: 'Low risk',
  2: 'High risk',
  3: 'Critical risk',
};

const EntryDetails = ({ entry }: { entry: Entry }) => {
  switch (entry.type) {
    case 'Hospital':
      return (
        <div>
          <p>discharge: {entry.discharge.date} - {entry.discharge.criteria}</p>
        </div>
      );
    case 'OccupationalHealthcare':
      return (
        <div>
          <p>employer: {entry.employerName}</p>
          {entry.sickLeave && (
            <p>
              sick leave: {entry.sickLeave.startDate} - {entry.sickLeave.endDate}
            </p>
          )}
        </div>
      );
    case 'HealthCheck':
      return (
        <div>
          <p>health check rating: {healthRatingLabel[entry.healthCheckRating]}</p>
        </div>
      );
    default:
      return assertNever(entry);
  }
};

export default EntryDetails;