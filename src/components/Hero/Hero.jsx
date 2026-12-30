import { Link } from 'react-router-dom';
import heroImage from '../../assets/hero-food.jpg';
import './Hero.css';

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__inner container">
        <div className="hero__text">
          <h1 id="hero-title">Little Lemon</h1>
          <p className="hero__location">Chicago</p>
          <p className="hero__description">
            We are a family-owned Mediterranean restaurant, focused on
            traditional recipes served with a modern twist.
          </p>
          <Link className="button" to="/reservations">Reserve a table</Link>
        </div>
        <img
          className="hero__image"
          src={heroImage}
          alt="Chef holding a slate of freshly topped appetizers"
          width="900"
          height="1000"
        />
      </div>
    </section>
  );
}

export default Hero;
