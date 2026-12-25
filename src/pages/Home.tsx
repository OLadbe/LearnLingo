import { Link } from 'react-router-dom';

const heroImage = import.meta.env.VITE_HERO_IMAGE;

const stats = [
  ['32,000 +', 'Experienced tutors'],
  ['300,000 +', '5-star tutor reviews'],
  ['120 +', 'Subjects taught'],
  ['200 +', 'Tutor nationalities'],
];

const Home = () => (
  <main className="home">
    <section className="hero">
      <h1>
        Unlock your potential with the best <em>language</em> tutors
      </h1>
      <p>
        Embark on an Exciting Language Journey with Expert Language Tutors: Elevate your
        language proficiency to new heights by connecting with highly qualified and
        experienced tutors.
      </p>
      <Link className="button" to="/teachers">
        Get started
      </Link>
    </section>
    <div className="hero-art">
      <img src={`${import.meta.env.BASE_URL}hero.png`} alt="Student with a laptop" />
    </div>
    <ul className="numbers">
      {stats.map(([value, label]) => (
        <li key={label}>
          <strong>{value}</strong>
          <span>{label}</span>
        </li>
      ))}
    </ul>
  </main>
);

export default Home;
