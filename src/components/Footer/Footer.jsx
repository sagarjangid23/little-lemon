import { Link } from 'react-router-dom';
import restaurant from '../../assets/restaurant.jpg';
import { navLinks } from '../../data/navLinks';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner container">
        <img src={restaurant} alt="" width="1200" height="800" loading="lazy" />

        <nav aria-labelledby="footer-nav">
          <h2 id="footer-nav">Explore</h2>
          <ul>
            {navLinks.map(({ label, to }) => (
              <li key={to}><Link to={to}>{label}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <h2>Contact</h2>
          <address>
            Little Lemon<br />
            Chicago, Illinois<br />
            <a href="tel:+13125550100">(312) 555-0100</a><br />
            <a href="mailto:hello@littlelemon.example">hello@littlelemon.example</a>
          </address>
        </div>

        <div>
          <h2>Table bookings</h2>
          <p>Every evening from 5 pm.</p>
          <p><Link to="/reservations">Reserve a table</Link></p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
