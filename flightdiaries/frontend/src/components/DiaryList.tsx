import type { DiaryEntry } from '../types';

const DiaryList = ({ diaries }: { diaries: DiaryEntry[] }) => {
  return (
    <div>
      <h2>Diary entries</h2>
      {diaries.map((diary) => (
        <div key={diary.id} className="diary-entry">
          <p>
            <b>{diary.date}</b>
          </p>
          <p>weather: {diary.weather}</p>
          <p>visibility: {diary.visibility}</p>
          {diary.comment && <p>comment: {diary.comment}</p>}
        </div>
      ))}
    </div>
  );
};

export default DiaryList;