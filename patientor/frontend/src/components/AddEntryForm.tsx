import { useState } from 'react';
import {
  Box,
  Button,
  Checkbox,
  FormControl,
  InputLabel,
  ListItemText,
  MenuItem,
  OutlinedInput,
  Select,
  TextField,
  Typography,
} from '@mui/material';
import patientService from '../services/patients';
import {
  HealthCheckRating,
  type Diagnosis,
  type EntryWithoutId,
  type Patient,
} from '../types';
import { getErrorMessage } from '../utils';

interface Props {
  patientId: string;
  diagnoses: Diagnosis[];
  onAdded: (patient: Patient) => void;
  onCancel: () => void;
}

type EntryType = 'HealthCheck' | 'Hospital' | 'OccupationalHealthcare';

const AddEntryForm = ({ patientId, diagnoses, onAdded, onCancel }: Props) => {
  const [entryType, setEntryType] = useState<EntryType>('HealthCheck');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');
  const [specialist, setSpecialist] = useState('');
  const [healthCheckRating, setHealthCheckRating] = useState<HealthCheckRating>(
    HealthCheckRating.Healthy
  );
  const [dischargeDate, setDischargeDate] = useState('');
  const [dischargeCriteria, setDischargeCriteria] = useState('');
  const [employerName, setEmployerName] = useState('');
  const [sickLeaveStart, setSickLeaveStart] = useState('');
  const [sickLeaveEnd, setSickLeaveEnd] = useState('');
  const [diagnosisCodes, setDiagnosisCodes] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const submit = async (event: React.SyntheticEvent) => {
    event.preventDefault();
    setError(null);

    let entry: EntryWithoutId;

    if (entryType === 'HealthCheck') {
      entry = {
        type: 'HealthCheck',
        date,
        description,
        specialist,
        healthCheckRating,
        diagnosisCodes: diagnosisCodes.length > 0 ? diagnosisCodes : undefined,
      };
    } else if (entryType === 'Hospital') {
      entry = {
        type: 'Hospital',
        date,
        description,
        specialist,
        discharge: { date: dischargeDate, criteria: dischargeCriteria },
        diagnosisCodes: diagnosisCodes.length > 0 ? diagnosisCodes : undefined,
      };
    } else {
      entry = {
        type: 'OccupationalHealthcare',
        date,
        description,
        specialist,
        employerName,
        sickLeave:
          sickLeaveStart && sickLeaveEnd
            ? { startDate: sickLeaveStart, endDate: sickLeaveEnd }
            : undefined,
        diagnosisCodes: diagnosisCodes.length > 0 ? diagnosisCodes : undefined,
      };
    }

    try {
      const updated = await patientService.createEntry(patientId, entry);
      onAdded(updated);
    } catch (err: unknown) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <Box sx={{ border: '1px solid #ccc', padding: 2, marginBottom: 2 }}>
      <Typography variant="h6">Add new entry</Typography>

      {error && <Typography color="error">{error}</Typography>}

      <FormControl fullWidth margin="normal">
        <InputLabel id="entry-type-label">Entry type</InputLabel>
        <Select
          labelId="entry-type-label"
          label="Entry type"
          value={entryType}
          onChange={(e) => setEntryType(e.target.value as EntryType)}
        >
          <MenuItem value="HealthCheck">HealthCheck</MenuItem>
          <MenuItem value="Hospital">Hospital</MenuItem>
          <MenuItem value="OccupationalHealthcare">OccupationalHealthcare</MenuItem>
        </Select>
      </FormControl>

      <TextField
        label="Date"
        type="date"
        fullWidth
        margin="normal"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <TextField
        label="Description"
        fullWidth
        margin="normal"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <TextField
        label="Specialist"
        fullWidth
        margin="normal"
        value={specialist}
        onChange={(e) => setSpecialist(e.target.value)}
      />

      {entryType === 'HealthCheck' && (
        <FormControl fullWidth margin="normal">
          <InputLabel id="health-rating-label">Health check rating</InputLabel>
          <Select
            labelId="health-rating-label"
            label="Health check rating"
            value={healthCheckRating}
            onChange={(e) =>
              setHealthCheckRating(Number(e.target.value) as HealthCheckRating)
            }
          >
            <MenuItem value={HealthCheckRating.Healthy}>Healthy</MenuItem>
            <MenuItem value={HealthCheckRating.LowRisk}>Low risk</MenuItem>
            <MenuItem value={HealthCheckRating.HighRisk}>High risk</MenuItem>
            <MenuItem value={HealthCheckRating.CriticalRisk}>Critical risk</MenuItem>
          </Select>
        </FormControl>
      )}

      {entryType === 'Hospital' && (
        <>
          <TextField
            label="Discharge date"
            type="date"
            fullWidth
            margin="normal"
            value={dischargeDate}
            onChange={(e) => setDischargeDate(e.target.value)}
          />
          <TextField
            label="Discharge criteria"
            fullWidth
            margin="normal"
            value={dischargeCriteria}
            onChange={(e) => setDischargeCriteria(e.target.value)}
          />
        </>
      )}

      {entryType === 'OccupationalHealthcare' && (
        <>
          <TextField
            label="Employer name"
            fullWidth
            margin="normal"
            value={employerName}
            onChange={(e) => setEmployerName(e.target.value)}
          />
          <TextField
            label="Sick leave start"
            type="date"
            fullWidth
            margin="normal"
            value={sickLeaveStart}
            onChange={(e) => setSickLeaveStart(e.target.value)}
          />
          <TextField
            label="Sick leave end"
            type="date"
            fullWidth
            margin="normal"
            value={sickLeaveEnd}
            onChange={(e) => setSickLeaveEnd(e.target.value)}
          />
        </>
      )}

      <FormControl fullWidth margin="normal">
        <InputLabel id="diagnosis-codes-label">Diagnosis codes</InputLabel>
        <Select
          labelId="diagnosis-codes-label"
          multiple
          value={diagnosisCodes}
          onChange={(e) =>
            setDiagnosisCodes(
              typeof e.target.value === 'string'
                ? e.target.value.split(',')
                : (e.target.value as string[])
            )
          }
          input={<OutlinedInput label="Diagnosis codes" />}
          renderValue={(selected) => selected.join(', ')}
        >
          {diagnoses.map((d) => (
            <MenuItem key={d.code} value={d.code}>
              <Checkbox checked={diagnosisCodes.includes(d.code)} />
              <ListItemText primary={`${d.code} ${d.name}`} />
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <Button type="submit" variant="contained" onClick={submit}>
        Add
      </Button>
      <Button variant="outlined" sx={{ marginLeft: 1 }} onClick={onCancel}>
        Cancel
      </Button>
    </Box>
  );
};

export default AddEntryForm;