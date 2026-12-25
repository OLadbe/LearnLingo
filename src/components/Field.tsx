import { useId, useState, type InputHTMLAttributes } from 'react';
import type { UseFormRegisterReturn } from 'react-hook-form';
import { Icon } from './Icon';

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  registration: UseFormRegisterReturn;
}

export const Field = ({ label, error, registration, type = 'text', ...rest }: Props) => {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const password = type === 'password';

  return (
    <div className="field">
      <label className="sr-only" htmlFor={id}>
        {label}
      </label>
      <div className="field-box">
        <input
          id={id}
          type={password && visible ? 'text' : type}
          placeholder={label}
          required
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          {...rest}
          {...registration}
        />
        {password && (
          <button
            type="button"
            className="field-toggle"
            aria-label={visible ? 'Hide password' : 'Show password'}
            onClick={() => setVisible(!visible)}
          >
            <Icon name={visible ? 'eye' : 'eyeOff'} />
          </button>
        )}
      </div>
      {error && (
        <p id={`${id}-error`} className="error">
          {error}
        </p>
      )}
    </div>
  );
};
