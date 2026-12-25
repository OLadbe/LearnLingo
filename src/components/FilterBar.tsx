import { LANGUAGES, LEVELS, PRICES } from '../config/options';
import type { Filters } from '../types';

const fields = [
  { key: 'language', label: 'Languages', all: 'All languages', options: LANGUAGES },
  { key: 'level', label: 'Level of knowledge', all: 'All levels', options: LEVELS },
  { key: 'price', label: 'Price', all: 'Any', options: PRICES.map(String) },
] as const;

export const FilterBar = ({
  value,
  onChange,
}: {
  value: Filters;
  onChange: (filters: Filters) => void;
}) => (
  <form className="filters" aria-label="Filter teachers">
    {fields.map(({ key, label, all, options }) => (
      <label key={key} className="filter">
        <span>{label}</span>
        <select
          value={value[key]}
          onChange={(event) => onChange({ ...value, [key]: event.target.value })}
        >
          <option value="">{all}</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {key === 'price' ? `${option} $` : option}
            </option>
          ))}
        </select>
      </label>
    ))}
  </form>
);
