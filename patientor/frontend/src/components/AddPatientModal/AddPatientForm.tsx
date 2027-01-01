import { useState } from 'react';
import {
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  SelectChangeEvent,
  Button,
} from '@mui/material';
import { Gender, PatientFormValues } from '../../types';

interface Props {
  onSubmit: (values: PatientFormValues) => void;
  onCancel: () => void;
  error?: string;
}

const AddPatientForm = ({ onSubmit, onCancel, error }: Props) => {
  const [name, setName] = useState('');
  const [occupation, setOccupation] = useState('');
  const [ssn, setSsn] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [gender, setGender] = useState<Gender>(Gender.Other);

  const onGenderChange = (event: SelectChangeEvent<string>) => {
    event.preventDefault();
    if (typeof event.target.value === 'string') {
      const value = event.target.value;
      const found = Object.values(Gender).find((g) => g === value);
      if (found) {
        setGender(found);
      }
    }
  };

  const createPatient = (event: React.SyntheticEvent) => {
    event.preventDefault();
    onSubmit({
      name,
      occupation,
      ssn,
      dateOfBirth,
      gender,
    });
  };

  return (
    <div>
      <form onSubmit={createPatient}>
        <TextField
          label="Name"
          fullWidth
          value={name}
          onChange={({ target }) => setName(target.value)}
        />
        <TextField
          label="Social security number"
          fullWidth
          value={ssn}
          onChange={({ target }) => setSsn(target.value)}
        />
        <TextField
          label="Date of birth"
          placeholder="YYYY-MM-DD"
          fullWidth
          value={dateOfBirth}
          onChange={({ target }) => setDateOfBirth(target.value)}
        />
        <TextField
          label="Occupation"
          fullWidth
          value={occupation}
          onChange={({ target }) => setOccupation(target.value)}
        />
        <FormControl fullWidth style={{ marginTop: 15 }}>
          <InputLabel id="gender-label">Gender</InputLabel>
          <Select
            label="Gender"
            labelId="gender-label"
            value={gender}
            onChange={onGenderChange}
          >
            <MenuItem value={Gender.Male}>Male</MenuItem>
            <MenuItem value={Gender.Female}>Female</MenuItem>
            <MenuItem value={Gender.Other}>Other</MenuItem>
          </Select>
          <FormHelperText>Select gender</FormHelperText>
        </FormControl>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <Button type="submit" variant="contained" color="primary">
          Add
        </Button>
        <Button type="button" variant="outlined" color="primary" onClick={onCancel}>
          Cancel
        </Button>
      </form>
    </div>
  );
};

export default AddPatientForm;