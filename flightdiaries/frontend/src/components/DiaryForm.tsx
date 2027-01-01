import { useState, type SyntheticEvent } from 'react';
import diaryService from '../services/diaries';
import { Weather, Visibility, type NewDiaryEntry, type DiaryEntry } from '../types';
import { getErrorMessage } from '../utils';

interface Props {
  onCreated: (entry: DiaryEntry) => void;
  setError: (message: string | null) => void;
}

const DiaryForm = ({ onCreated, setError }: Props) => {
  const [date, setDate] = useState('');
  const [weather, setWeather] = useState<Weather>(Weather.Sunny);
  const [visibility, setVisibility] = useState<Visibility>(Visibility.Great);
  const [comment, setComment] = useState('');

  const submit = async (event: SyntheticEvent) => {
    event.preventDefault();
    setError(null);

    const newEntry: NewDiaryEntry = {
      date,
      weather,
      visibility,
      comment: comment.trim() === '' ? undefined : comment,
    };

    try {
      const created = await diaryService.create(newEntry);
      onCreated(created);
      setDate('');
      setWeather(Weather.Sunny);
      setVisibility(Visibility.Great);
      setComment('');
    } catch (error: unknown) {
      setError(getErrorMessage(error));
    }
  };

  return (
    <form onSubmit={submit}>
      <div>
        <label>
          date
          <input
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />
        </label>
      </div>

      <fieldset>
        <legend>weather</legend>
        {(Object.values(Weather) as Weather[]).map((value) => (
          <label key={value}>
            <input
              type="radio"
              name="weather"
              value={value}
              checked={weather === value}
              onChange={() => setWeather(value)}
            />
            {value}
          </label>
        ))}
      </fieldset>

      <fieldset>
        <legend>visibility</legend>
        {(Object.values(Visibility) as Visibility[]).map((value) => (
          <label key={value}>
            <input
              type="radio"
              name="visibility"
              value={value}
              checked={visibility === value}
              onChange={() => setVisibility(value)}
            />
            {value}
          </label>
        ))}
      </fieldset>

      <div>
        <label>
          comment
          <input
            value={comment}
            onChange={(event) => setComment(event.target.value)}
          />
        </label>
      </div>

      <button type="submit">add entry</button>
    </form>
  );
};

export default DiaryForm;