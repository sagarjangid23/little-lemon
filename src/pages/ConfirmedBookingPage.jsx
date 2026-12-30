import { Link, Navigate, useLocation } from 'react-router-dom';
import { HiCheckCircle } from 'react-icons/hi';
import { parseDate } from '../utils/booking';
import './pages.css';

function ConfirmedBookingPage() {
  const booking = useLocation().state?.booking;

  // Opened directly, without submitting the form first
  if (!booking) return <Navigate to="/reservations" replace />;

  const date = parseDate(booking.date).toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
  });

  return (
    <section className="message-page container" aria-labelledby="confirmed-title">
      <HiCheckCircle className="message-page__icon" aria-hidden="true" />
      <h1 id="confirmed-title">Your table is booked</h1>
      <p>Thank you, {booking.name}. We look forward to seeing you.</p>
      <dl className="booking-summary">
        <div><dt>Date</dt><dd>{date}</dd></div>
        <div><dt>Time</dt><dd>{booking.time}</dd></div>
        <div><dt>Guests</dt><dd>{booking.guests}</dd></div>
        {booking.occasion !== 'None' && <div><dt>Occasion</dt><dd>{booking.occasion}</dd></div>}
      </dl>
      <Link className="button" to="/">Back to home</Link>
    </section>
  );
}

export default ConfirmedBookingPage;
