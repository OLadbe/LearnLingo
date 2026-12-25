import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { REASONS } from '../config/options';
import { useApp } from '../context/app-context';
import type { TeacherRecord } from '../types';
import { Avatar } from './Avatar';
import { Field } from './Field';
import { Modal } from './Modal';

const schema = yup.object({
  reason: yup.string().required('Choose a reason'),
  fullName: yup.string().trim().required('Full name is required'),
  email: yup.string().trim().email('Enter a valid email').required('Email is required'),
  phone: yup
    .string()
    .trim()
    .required('Phone number is required')
    .matches(/^\+?[\d\s()-]{9,18}$/, 'Enter a valid phone number'),
});

type Values = yup.InferType<typeof schema>;

export const BookingModal = ({
  teacher,
  onClose,
}: {
  teacher: TeacherRecord;
  onClose: () => void;
}) => {
  const { user, notify } = useApp();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Values>({
    resolver: yupResolver(schema),
    defaultValues: {
      reason: '',
      fullName: user?.name ?? '',
      email: user?.email ?? '',
      phone: '',
    },
  });

  const submit = handleSubmit(() => {
    onClose();
    notify(`Demo booking form completed for ${teacher.name}. Nothing was sent.`);
  });

  return (
    <Modal
      wide
      title="Book trial lesson"
      text="Our experienced tutor will assess your current language level, discuss your learning goals, and tailor the lesson to your specific needs."
      onClose={onClose}
    >
      <div className="booking-teacher">
        <Avatar src={teacher.avatar_url} name={teacher.name} />
        <p>
          <span>Your teacher</span>
          {teacher.name} {teacher.surname}
        </p>
      </div>
      <form onSubmit={submit} noValidate>
        <fieldset aria-describedby={errors.reason ? 'reason-error' : undefined}>
          <legend>
            What is your main reason for learning {teacher.languages.join(' or ')}?
          </legend>
          {REASONS.map((reason) => (
            <label key={reason} className="radio">
              <input type="radio" value={reason} {...register('reason')} />
              {reason}
            </label>
          ))}
          {errors.reason && (
            <p id="reason-error" className="error">
              {errors.reason.message}
            </p>
          )}
        </fieldset>
        <Field
          label="Full Name"
          autoComplete="name"
          registration={register('fullName')}
          error={errors.fullName?.message}
        />
        <Field
          label="Email"
          type="email"
          autoComplete="email"
          registration={register('email')}
          error={errors.email?.message}
        />
        <Field
          label="Phone number"
          type="tel"
          autoComplete="tel"
          registration={register('phone')}
          error={errors.phone?.message}
        />
        <button className="button button-block">Book</button>
      </form>
    </Modal>
  );
};
