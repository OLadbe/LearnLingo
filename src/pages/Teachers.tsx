import { useCallback, useEffect, useRef, useState } from 'react';
import { FilterBar } from '../components/FilterBar';
import { TeacherCard } from '../components/TeacherCard';
import { loadTeacherPage } from '../services/teachers';
import type { Filters, TeacherRecord } from '../types';

const Teachers = () => {
  const [filters, setFilters] = useState<Filters>({ language: '', level: '', price: '' });
  const [items, setItems] = useState<TeacherRecord[]>([]);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const cursor = useRef<string | null>(null);
  const request = useRef(0);

  const load = useCallback(
    async (reset: boolean) => {
      const current = ++request.current;
      setLoading(true);
      setFailed(false);
      if (reset) {
        cursor.current = null;
        setItems([]);
        setHasMore(false);
      }
      try {
        const page = await loadTeacherPage(filters, cursor.current);
        if (current !== request.current) return;
        cursor.current = page.cursor;
        setItems((list) => (reset ? page.items : [...list, ...page.items]));
        setHasMore(page.hasMore);
      } catch {
        if (current === request.current) setFailed(true);
      }
      if (current === request.current) setLoading(false);
    },
    [filters],
  );

  useEffect(() => {
    void load(true);
  }, [load]);

  return (
    <main className="catalog">
      <h1 className="sr-only">Teachers</h1>
      <FilterBar value={filters} onChange={setFilters} />
      <div className="list">
        {items.map((teacher) => (
          <TeacherCard key={teacher.id} teacher={teacher} level={filters.level} />
        ))}
      </div>
      {loading && <p className="state">Loading teachers…</p>}
      {failed && (
        <div className="state" role="alert">
          <p>Teachers could not be loaded.</p>
          <button type="button" className="button" onClick={() => load(!items.length)}>
            Try again
          </button>
        </div>
      )}
      {!loading && !failed && !items.length && (
        <p className="state">No teachers match these filters. Change one to see more.</p>
      )}
      {!loading && !failed && hasMore && (
        <button type="button" className="button load-more" onClick={() => load(false)}>
          Load more
        </button>
      )}
    </main>
  );
};

export default Teachers;
