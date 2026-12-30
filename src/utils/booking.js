import { fetchAPI } from './api';

export const MIN_GUESTS = 1;
export const MAX_GUESTS = 10;

// Date -> "YYYY-MM-DD" in local time (toISOString would use UTC and can be a day off)
export const toDateString = (date) => {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
};

// "YYYY-MM-DD" -> Date in local time
export const parseDate = (dateString) => new Date(`${dateString}T00:00`);

// Times that can still be booked on a date. For today, past times are removed.
export const getTimesForDate = (dateString, now = new Date()) => {
  const times = fetchAPI(parseDate(dateString));
  if (dateString !== toDateString(now)) return times;

  const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  return times.filter((time) => time > currentTime);
};

// First state for the reducer: the times available today
export const initializeTimes = () => getTimesForDate(toDateString(new Date()));

// Reducer: load new times when the user picks another date
export const updateTimes = (state, action) => {
  if (action.type === 'DATE_CHANGED' && action.date) {
    return getTimesForDate(action.date);
  }
  return state;
};

// Returns an object with one message per invalid field. Empty means valid.
export const validateBooking = (values, today = toDateString(new Date())) => {
  const errors = {};
  const guests = Number(values.guests);

  if (!values.date) errors.date = 'Choose a date.';
  else if (values.date < today) errors.date = 'Choose today or a later date.';

  if (!values.time) errors.time = 'Choose a time.';

  if (!Number.isInteger(guests) || guests < MIN_GUESTS || guests > MAX_GUESTS) {
    errors.guests = `Enter a number from ${MIN_GUESTS} to ${MAX_GUESTS}.`;
  }

  if (values.name.trim().length < 2) errors.name = 'Enter your name.';

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Enter an email address like name@example.com.';
  }

  return errors;
};
