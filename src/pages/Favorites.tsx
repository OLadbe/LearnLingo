import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { TeacherCard } from '../components/TeacherCard';
import { useApp } from '../context/app-context';
import { fetchTeacher } from '../services/db';
import type { TeacherRecord } from '../types';

const Favorites = () => {
  const { favorites, favoritesReady } = useApp();
  const [cache, setCache] = useState<Record<string, TeacherRecord | null>>({});
  const [failed, setFailed] = useState(false);
  const missing = favorites.filter((id) => !(id in cache)).join();

  useEffect(() => {
    if (!missing) return;
    const ids = missing.split(',');
    Promise.all(ids.map(fetchTeacher))
      .then((records) =>
        setCache((previous) => ({
          ...previous,
          ...Object.fromEntries(records.map((record, index) => [ids[index], record])),
        })),
      )
      .catch(() => setFailed(true));
  }, [missing]);

  const loading = !favoritesReady || Boolean(missing);

  return (
    <main className="catalog">
      <h1 className="page-title">Favorites</h1>
      <div className="list">
        {favorites.map((id) => {
          const teacher = cache[id];
          return teacher && <TeacherCard key={id} teacher={teacher} level="" />;
        })}
      </div>
      {failed ? (
        <p className="state" role="alert">
          Favorites could not be loaded. Reload the page.
        </p>
      ) : (
        loading && <p className="state">Loading favorites…</p>
      )}
      {!loading && !favorites.length && (
        <div className="state">
          <p>No favorites yet. Use the heart on a teacher card to save one.</p>
          <Link className="button" to="/teachers">
            Browse teachers
          </Link>
        </div>
      )}
    </main>
  );
};

export default Favorites;
