import { PAGE_SIZE } from '../config/options';
import type { Filters, TeacherPage, TeacherRecord } from '../types';
import { fetchTeacherChunk } from './db';

const matches = (teacher: TeacherRecord, { language, level, price }: Filters) =>
  (!language || teacher.languages.includes(language)) &&
  (!level || teacher.levels.includes(level)) &&
  (!price || teacher.price_per_hour === Number(price));

export const loadTeacherPage = async (
  filters: Filters,
  after: string | null,
): Promise<TeacherPage> => {
  const size = Object.values(filters).some(Boolean) ? 12 : PAGE_SIZE + 1;
  const found: TeacherRecord[] = [];
  let position = after;
  while (found.length <= PAGE_SIZE) {
    const chunk = await fetchTeacherChunk(position, size);
    found.push(...chunk.filter((teacher) => matches(teacher, filters)));
    if (chunk.length < size) break;
    position = chunk[chunk.length - 1].id;
  }
  const items = found.slice(0, PAGE_SIZE);
  return { items, cursor: items.at(-1)?.id ?? after, hasMore: found.length > PAGE_SIZE };
};
