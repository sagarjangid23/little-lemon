import { fetchAPI, submitAPI } from './api';
import { getTimesForDate, initializeTimes, toDateString, updateTimes, validateBooking } from './booking';

const validBooking = {
  date: '2030-05-10',
  time: '18:00',
  guests: '2',
  occasion: 'None',
  name: 'Ana Silva',
  email: 'ana@example.com',
};
const today = '2030-05-01';

describe('booking API', () => {
  test('returns the same times for the same date', () => {
    const date = new Date(2030, 4, 10);
    expect(fetchAPI(date).length).toBeGreaterThan(0);
    expect(fetchAPI(date)).toEqual(fetchAPI(date));
  });

  test('accepts a booking', () => {
    expect(submitAPI(validBooking)).toBe(true);
  });
});

describe('available times', () => {
  test('initializeTimes returns the times for today', () => {
    expect(initializeTimes()).toEqual(getTimesForDate(toDateString(new Date())));
  });

  test('updateTimes returns the times for the chosen date', () => {
    const times = updateTimes([], { type: 'DATE_CHANGED', date: '2030-05-10' });
    expect(times).toEqual(fetchAPI(new Date(2030, 4, 10)));
  });

  test('updateTimes keeps the state for an unknown action', () => {
    expect(updateTimes(['17:00'], { type: 'OTHER' })).toEqual(['17:00']);
  });

  test('times that have passed today are removed', () => {
    const now = new Date(2030, 4, 10, 20, 0);
    getTimesForDate('2030-05-10', now).forEach((time) => {
      expect(time > '20:00').toBe(true);
    });
    expect(getTimesForDate('2030-05-10', new Date(2030, 4, 10, 23, 59))).toEqual([]);
  });
});

describe('validateBooking', () => {
  test('a valid booking has no errors', () => {
    expect(validateBooking(validBooking, today)).toEqual({});
  });

  test.each([
    ['date', ''],
    ['date', '2030-04-30'],
    ['time', ''],
    ['guests', '0'],
    ['guests', '11'],
    ['guests', '2.5'],
    ['guests', ''],
    ['name', '  '],
    ['email', 'ana@example'],
  ])('rejects %s = "%s"', (field, value) => {
    const errors = validateBooking({ ...validBooking, [field]: value }, today);
    expect(Object.keys(errors)).toEqual([field]);
  });
});
