import { yupResolver } from '@hookform/resolvers/yup';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import type { AuthMode } from '../context/app-context';
import { authMessage, login, register as signUp } from '../services/auth';
import type { AppUser } from '../types';
import { Field } from './Field';
import { Modal } from './Modal';

interface Values {
  name: string;
  email: string;
  password: string;
}

const email = yup
  .string()
  .trim()
  .email('Enter a valid email')
  .required('Email is required');
const password = yup
  .string()
  .min(6, 'Use at least 6 characters')
  .required('Password is required');

const schemas = {
  login: yup.object({ name: yup.string().defined(), email, password }),
  register: yup.object({
    name: yup.string().trim().required('Name is required'),
    email,
    password,
  }),
};

const copy = {
  login: {
    title: 'Log In',
    text: 'Welcome back! Please enter your credentials to access your account and continue your search for a teacher.',
    action: 'Log In',
  },
  register: {
    title: 'Registration',
    text: 'Thank you for your interest in our platform! In order to register, we need some information. Please provide us with the following information.',
    action: 'Sign Up',
  },
};

interface Props {
  mode: AuthMode;
  onClose: () => void;
  onRegistered: (user: AppUser) => void;
}

export const AuthModal = ({ mode, onClose, onRegistered }: Props) => {
  const [failure, setFailure] = useState('');
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: yupResolver(schemas[mode]),
    defaultValues: { name: '', email: '', password: '' },
  });

  const submit = handleSubmit(async (values) => {
    setFailure('');
    try {
      if (mode === 'register')
        onRegistered(await signUp(values.name, values.email, values.password));
      else await login(values.email, values.password);
      onClose();
    } catch (error) {
      setFailure(authMessage(error));
    }
  });

  return (
    <Modal title={copy[mode].title} text={copy[mode].text} onClose={onClose}>
      <form onSubmit={submit} noValidate>
        {mode === 'register' && (
          <Field
            label="Name"
            autoComplete="name"
            registration={register('name')}
            error={errors.name?.message}
          />
        )}
        <Field
          label="Email"
          type="email"
          autoComplete="email"
          registration={register('email')}
          error={errors.email?.message}
        />
        <Field
          label="Password"
          type="password"
          autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
          registration={register('password')}
          error={errors.password?.message}
        />
        {failure && (
          <p className="error" role="alert">
            {failure}
          </p>
        )}
        <button className="button button-block" disabled={isSubmitting}>
          {copy[mode].action}
        </button>
      </form>
    </Modal>
  );
};
