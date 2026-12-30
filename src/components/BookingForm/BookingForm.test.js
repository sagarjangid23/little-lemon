import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BookingForm from './BookingForm';

const setup = (availableTimes = ['17:00', '18:30']) => {
  const dispatch = jest.fn();
  const onSubmit = jest.fn();
  render(<BookingForm availableTimes={availableTimes} dispatch={dispatch} onSubmit={onSubmit} />);
  return { dispatch, onSubmit };
};

const submit = () => userEvent.click(screen.getByRole('button', { name: 'Reserve table' }));

test('fields have HTML validation attributes', () => {
  setup();
  expect(screen.getByLabelText('Date')).toBeRequired();
  expect(screen.getByLabelText('Date')).toHaveAttribute('min');
  expect(screen.getByLabelText('Guests')).toHaveAttribute('min', '1');
  expect(screen.getByLabelText('Guests')).toHaveAttribute('max', '10');
  expect(screen.getByLabelText('Email')).toHaveAttribute('type', 'email');
});

test('an incomplete form shows errors, moves focus and is not submitted', () => {
  const { onSubmit } = setup();
  submit();
  expect(onSubmit).not.toHaveBeenCalled();
  expect(screen.getByText('Choose a time.')).toBeInTheDocument();
  expect(screen.getByLabelText('Name')).toBeInvalid();
  expect(screen.getByLabelText('17:00')).toHaveFocus();
});

test('a complete form is submitted with its values', () => {
  const { onSubmit } = setup();
  fireEvent.change(screen.getByLabelText('Date'), { target: { value: '2099-06-15' } });
  userEvent.click(screen.getByLabelText('18:30'));
  fireEvent.change(screen.getByLabelText('Guests'), { target: { value: '4' } });
  userEvent.selectOptions(screen.getByLabelText('Occasion'), 'Birthday');
  userEvent.type(screen.getByLabelText('Name'), 'Ana Silva');
  userEvent.type(screen.getByLabelText('Email'), 'ana@example.com');
  submit();
  expect(onSubmit).toHaveBeenCalledWith({
    date: '2099-06-15',
    time: '18:30',
    guests: '4',
    occasion: 'Birthday',
    name: 'Ana Silva',
    email: 'ana@example.com',
  });
});

test('changing the date asks for new times and clears the chosen time', () => {
  const { dispatch } = setup();
  userEvent.click(screen.getByLabelText('17:00'));
  fireEvent.change(screen.getByLabelText('Date'), { target: { value: '2099-06-15' } });
  expect(dispatch).toHaveBeenCalledWith({ type: 'DATE_CHANGED', date: '2099-06-15' });
  expect(screen.getByLabelText('17:00')).not.toBeChecked();
});

test('says so when a date has no times left', () => {
  setup([]);
  expect(screen.getByText(/No tables left/)).toBeInTheDocument();
});
