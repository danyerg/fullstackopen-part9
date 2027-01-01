import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Typography, Box, Paper, Button } from '@mui/material';
import patientService from '../services/patients';
import type { Patient, Diagnosis } from '../types';
import EntryDetails from './EntryDetails';
import AddEntryForm from './AddEntryForm';

interface Props {
  diagnoses: Diagnosis[];
}

const PatientPage = ({ diagnoses }: Props) => {
  const { id } = useParams<{ id: string }>();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (!id) return;

    const fetchPatient = async () => {
      try {
        const data = await patientService.getById(id);
        setPatient(data);
      } catch {
        setError('Patient not found');
      }
    };

    void fetchPatient();
  }, [id]);

  if (error) return <Typography color="error">{error}</Typography>;
  if (!patient) return <Typography>Loading...</Typography>;

  const diagnosisName = (code: string) =>
    diagnoses.find((d) => d.code === code)?.name ?? code;

  return (
    <Box>
      <Typography variant="h4" sx={{ marginBottom: 2 }}>
        {patient.name}
      </Typography>
      <Typography>gender: {patient.gender}</Typography>
      <Typography>ssn: {patient.ssn ?? 'unknown'}</Typography>
      <Typography>occupation: {patient.occupation}</Typography>
      {patient.dateOfBirth && (
        <Typography>date of birth: {patient.dateOfBirth}</Typography>
      )}

      <Typography variant="h5" sx={{ marginTop: 3, marginBottom: 1 }}>
        entries
      </Typography>

      {patient.entries.length === 0 && <Typography>No entries</Typography>}

      {patient.entries.map((entry) => (
        <Paper key={entry.id} sx={{ padding: 2, marginBottom: 2 }}>
          <Typography>
            {entry.date} - {entry.description}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            specialist: {entry.specialist}
          </Typography>
          {entry.diagnosisCodes && (
            <ul>
              {entry.diagnosisCodes.map((code) => (
                <li key={code}>
                  {code} {diagnosisName(code)}
                </li>
              ))}
            </ul>
          )}
          <EntryDetails entry={entry} />
        </Paper>
      ))}

      {!showForm && (
        <Button variant="contained" onClick={() => setShowForm(true)}>
          Add New Entry
        </Button>
      )}

      {showForm && (
        <AddEntryForm
          patientId={patient.id}
          diagnoses={diagnoses}
          onAdded={(updated) => {
            setPatient(updated);
            setShowForm(false);
          }}
          onCancel={() => setShowForm(false)}
        />
      )}
    </Box>
  );
};

export default PatientPage;