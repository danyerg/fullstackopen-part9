import { useEffect, useState } from 'react';
import type { DiaryEntry } from './types';
import diaryService from './services/diaries';
import DiaryList from './components/DiaryList';
import DiaryForm from './components/DiaryForm';
import { getErrorMessage } from './utils';

const App = () => {
  const [diaries, setDiaries] = useState<DiaryEntry[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const fetchDiaries = async () => {
      try {
        const data = await diaryService.getAll();
        setDiaries(data);
      } catch (error: unknown) {
        setErrorMessage(getErrorMessage(error));
      }
    };

    void fetchDiaries();
  }, []);

  const handleCreated = (entry: DiaryEntry) => {
    setDiaries((prev) => prev.concat(entry));
    setErrorMessage(null);
  };

  return (
    <div>
      <h1>Flight diaries</h1>

      {errorMessage && <div className="error">{errorMessage}</div>}

      <DiaryForm onCreated={handleCreated} setError={setErrorMessage} />
      <DiaryList diaries={diaries} />
    </div>
  );
};

export default App;