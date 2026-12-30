import { useRef, useState } from 'react';
import { MAX_GUESTS, MIN_GUESTS, toDateString, validateBooking } from '../../utils/booking';
import FormField from './FormField';
import './BookingForm.css';

const occasions = ['None', 'Birthday', 'Anniversary', 'Engagement', 'Other'];

function BookingForm({ availableTimes, dispatch, onSubmit }) {
  const today = toDateString(new Date());
  const formRef = useRef(null);
  const [touched, setTouched] = useState({});
  const [values, setValues] = useState({
    date: today,
    time: '',
    guests: '2',
    occasion: 'None',
    name: '',
    email: '',
  });

  const errors = validateBooking(values, today);

  // A message only shows after the user has visited that field
  const visibleError = (field) => (touched[field] ? errors[field] : undefined);

  const handleChange = (event) => {
    const { name, value } = event.target;

    if (name === 'date') {
      // Each date has its own times, so the old choice no longer applies
      setValues({ ...values, date: value, time: '' });
      dispatch({ type: 'DATE_CHANGED', date: value });
    } else {
      setValues({ ...values, [name]: value });
    }
  };

  const handleBlur = (event) => {
    setTouched({ ...touched, [event.target.name]: true });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const firstInvalidField = Object.keys(errors)[0];

    if (firstInvalidField) {
      setTouched({ date: true, time: true, guests: true, name: true, email: true });
      formRef.current.querySelector(`[name="${firstInvalidField}"]`)?.focus();
      return;
    }
    onSubmit(values);
  };

  // Props shared by every text-like field
  const fieldProps = (name) => ({
    name,
    value: values[name],
    error: visibleError(name),
    onChange: handleChange,
    onBlur: handleBlur,
  });

  return (
    <form className="booking-form" ref={formRef} onSubmit={handleSubmit} noValidate aria-label="Reserve a table">
      <FormField label="Date" type="date" min={today} required {...fieldProps('date')} />

      <FormField
        label="Guests"
        type="number"
        min={MIN_GUESTS}
        max={MAX_GUESTS}
        inputMode="numeric"
        required
        {...fieldProps('guests')}
      />

      <fieldset
        className="booking-form__times"
        aria-describedby={visibleError('time') ? 'time-error' : undefined}
      >
        <legend>Time</legend>
        {availableTimes.length === 0 ? (
          <p role="status">No tables left on this date. Please try another day.</p>
        ) : (
          <div className="booking-form__time-grid">
            {availableTimes.map((time) => (
              <label className="time-option" key={time}>
                <input
                  type="radio"
                  name="time"
                  value={time}
                  checked={values.time === time}
                  onChange={handleChange}
                  required
                />
                <span>{time}</span>
              </label>
            ))}
          </div>
        )}
        {visibleError('time') && <p className="field-error" id="time-error">{errors.time}</p>}
      </fieldset>

      <FormField label="Occasion" as="select" {...fieldProps('occasion')}>
        {occasions.map((occasion) => <option key={occasion}>{occasion}</option>)}
      </FormField>

      <FormField label="Name" type="text" autoComplete="name" required {...fieldProps('name')} />
      <FormField label="Email" type="email" autoComplete="email" required {...fieldProps('email')} />

      <button className="button booking-form__submit" type="submit">Reserve table</button>
    </form>
  );
}

export default BookingForm;
