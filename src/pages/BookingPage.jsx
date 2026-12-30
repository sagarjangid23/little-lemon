import { useReducer, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BookingForm from '../components/BookingForm/BookingForm';
import { submitAPI } from '../utils/api';
import { initializeTimes, updateTimes } from '../utils/booking';
import restaurant from '../assets/restaurant.jpg';
import './pages.css';

function BookingPage() {
  const [availableTimes, dispatch] = useReducer(updateTimes, [], initializeTimes);
  const [submitFailed, setSubmitFailed] = useState(false);
  const navigate = useNavigate();

  const submitForm = (booking) => {
    if (submitAPI(booking)) {
      navigate('/booking-confirmed', { state: { booking } });
    } else {
      setSubmitFailed(true);
    }
  };

  return (
    <>
      <div className="page-banner">
        <div className="container">
          <h1>Reserve a table</h1>
          <p>Pick a date and time, and we’ll have your table ready.</p>
        </div>
      </div>
      <div className="booking-page container">
        <section aria-label="Booking details">
          {submitFailed && (
            <p className="field-error" role="alert">
              We couldn’t save your booking. Please try again.
            </p>
          )}
          <BookingForm availableTimes={availableTimes} dispatch={dispatch} onSubmit={submitForm} />
        </section>
        <aside>
          <img src={restaurant} alt="The Little Lemon terrace with tables along a wooden deck" width="1200" height="800" />
          <h2>Before you book</h2>
          <p>Online bookings are for up to 10 guests. For a larger party, call us on <a href="tel:+13125550100">(312) 555-0100</a>.</p>
        </aside>
      </div>
    </>
  );
}

export default BookingPage;
