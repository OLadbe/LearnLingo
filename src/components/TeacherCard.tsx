import { useId, useState } from 'react';
import { useApp } from '../context/app-context';
import type { TeacherRecord } from '../types';
import { Avatar } from './Avatar';
import { BookingModal } from './BookingModal';
import { Icon } from './Icon';

export const TeacherCard = ({
  teacher,
  level,
}: {
  teacher: TeacherRecord;
  level: string;
}) => {
  const [open, setOpen] = useState(false);
  const [booking, setBooking] = useState(false);
  const { favorites, toggleFavorite } = useApp();
  const detailsId = useId();
  const favorite = favorites.includes(teacher.id);
  const fullName = `${teacher.name} ${teacher.surname}`;
  const highlighted = teacher.levels.includes(level) ? level : teacher.levels[0];

  return (
    <article className="card">
      <div className="card-avatar">
        <Avatar src={teacher.avatar_url} name={fullName} />
        <span className="online" />
      </div>
      <header className="card-head">
        <div className="card-title">
          <p className="muted">Languages</p>
          <h2>{fullName}</h2>
        </div>
        <ul className="stats">
          <li>
            <Icon name="book" size={16} />
            Lessons online
          </li>
          <li>Lessons done: {teacher.lessons_done}</li>
          <li>
            <Icon name="star" size={16} />
            Rating: {teacher.rating.toFixed(1)}
          </li>
          <li>
            Price / 1 hour: <span className="price">{teacher.price_per_hour}$</span>
          </li>
        </ul>
        <button
          type="button"
          className="heart"
          aria-pressed={favorite}
          aria-label={`Favorite ${fullName}`}
          onClick={() => toggleFavorite(teacher.id)}
        >
          <Icon name="heart" size={26} />
        </button>
      </header>
      <div className="card-body">
        <dl className="facts">
          <div>
            <dt>Speaks:</dt>
            <dd className="underlined">{teacher.languages.join(', ')}</dd>
          </div>
          <div>
            <dt>Lesson Info:</dt>
            <dd>{teacher.lesson_info}</dd>
          </div>
          <div>
            <dt>Conditions:</dt>
            <dd>{teacher.conditions.join(' ')}</dd>
          </div>
        </dl>
        <button
          type="button"
          className="text-button"
          aria-expanded={open}
          aria-controls={detailsId}
          onClick={() => setOpen(!open)}
        >
          {open ? 'Show less' : 'Read more'}
        </button>
        <div id={detailsId} hidden={!open}>
          <p>{teacher.experience}</p>
          <ul className="reviews">
            {teacher.reviews.map((review) => (
              <li key={`${review.reviewer_name}-${review.comment}`}>
                <div className="reviewer">
                  <Avatar name={review.reviewer_name} />
                  <p>
                    <span className="muted">{review.reviewer_name}</span>
                    <span className="score">
                      <Icon name="star" size={16} />
                      {review.reviewer_rating.toFixed(1)}
                    </span>
                  </p>
                </div>
                <p>{review.comment}</p>
              </li>
            ))}
          </ul>
        </div>
        <ul className="levels">
          {teacher.levels.map((item) => (
            <li key={item} className={item === highlighted ? 'active' : undefined}>
              #{item}
            </li>
          ))}
        </ul>
        {open && (
          <button type="button" className="button" onClick={() => setBooking(true)}>
            Book trial lesson
          </button>
        )}
      </div>
      {booking && <BookingModal teacher={teacher} onClose={() => setBooking(false)} />}
    </article>
  );
};
