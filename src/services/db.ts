import {
  get,
  limitToFirst,
  orderByKey,
  query,
  ref,
  remove,
  set,
  startAfter,
} from 'firebase/database';
import type { Teacher, TeacherRecord } from '../types';
import { auth, database, databaseURL } from './firebase';

const useRest = import.meta.env.VITE_DATA_SOURCE === 'rest';

const requireDatabase = () => {
  if (!database) throw new Error('Firebase is not configured');
  return database;
};

const rest = async <T>(
  path: string,
  params: Record<string, string> = {},
  init?: RequestInit,
): Promise<T> => {
  const search = new URLSearchParams(params);
  const token = await auth?.currentUser?.getIdToken();
  if (token) search.set('auth', token);
  const response = await fetch(`${databaseURL}/${path}.json?${search}`, init);
  if (!response.ok) throw new Error(`Database request failed: ${response.status}`);
  return response.json() as Promise<T>;
};

const toRecords = (data: Record<string, Teacher> | null): TeacherRecord[] =>
  Object.entries(data ?? {})
    .map(([id, teacher]) => ({ ...teacher, id }))
    .sort((a, b) => a.id.localeCompare(b.id));

export const fetchTeacherChunk = async (
  after: string | null,
  size: number,
): Promise<TeacherRecord[]> => {
  if (useRest) {
    const data = await rest<Record<string, Teacher> | null>('teachers', {
      orderBy: '"$key"',
      limitToFirst: String(after ? size + 1 : size),
      ...(after ? { startAt: JSON.stringify(after) } : {}),
    });
    return toRecords(data)
      .filter((teacher) => teacher.id !== after)
      .slice(0, size);
  }
  const constraints = [
    orderByKey(),
    ...(after ? [startAfter(after)] : []),
    limitToFirst(size),
  ];
  const snapshot = await get(query(ref(requireDatabase(), 'teachers'), ...constraints));
  return toRecords(snapshot.val());
};

export const fetchTeacher = async (id: string): Promise<TeacherRecord | null> => {
  const data: Teacher | null = useRest
    ? await rest<Teacher | null>(`teachers/${id}`)
    : (await get(ref(requireDatabase(), `teachers/${id}`))).val();
  return data ? { ...data, id } : null;
};

export const fetchFavoriteIds = async (uid: string): Promise<string[]> => {
  const path = `users/${uid}/favorites`;
  const data: Record<string, boolean> | null = useRest
    ? await rest(path)
    : (await get(ref(requireDatabase(), path))).val();
  return Object.keys(data ?? {});
};

export const saveFavorite = async (uid: string, id: string, active: boolean) => {
  const path = `users/${uid}/favorites/${id}`;
  if (useRest) {
    await rest(
      path,
      {},
      { method: active ? 'PUT' : 'DELETE', body: active ? 'true' : null },
    );
    return;
  }
  const node = ref(requireDatabase(), path);
  await (active ? set(node, true) : remove(node));
};

export const saveProfile = async (uid: string, name: string, email: string) => {
  if (useRest) {
    await rest(
      `users/${uid}/profile`,
      {},
      { method: 'PUT', body: JSON.stringify({ name, email }) },
    );
    return;
  }
  await set(ref(requireDatabase(), `users/${uid}/profile`), { name, email });
};
