import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

const renderAt = (path) => render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);

test('a guest can book a table from the home page', () => {
  renderAt('/');
  userEvent.click(screen.getAllByRole('link', { name: 'Reserve a table' })[0]);
  expect(screen.getByRole('heading', { level: 1, name: 'Reserve a table' })).toBeInTheDocument();

  fireEvent.change(screen.getByLabelText('Date'), { target: { value: '2099-06-15' } });
  userEvent.click(screen.getAllByRole('radio')[0]);
  userEvent.type(screen.getByLabelText('Name'), 'Ana Silva');
  userEvent.type(screen.getByLabelText('Email'), 'ana@example.com');
  userEvent.click(screen.getByRole('button', { name: 'Reserve table' }));

  expect(screen.getByRole('heading', { name: 'Your table is booked' })).toBeInTheDocument();
  expect(screen.getByText('Monday, June 15, 2099')).toBeInTheDocument();
});

test('the confirmation page redirects to the form when there is no booking', () => {
  renderAt('/booking-confirmed');
  expect(screen.getByRole('heading', { level: 1, name: 'Reserve a table' })).toBeInTheDocument();
});

test('the order total follows the chosen quantities', () => {
  renderAt('/order-online');
  userEvent.click(screen.getByRole('button', { name: 'Add one Greek salad' }));
  userEvent.click(screen.getByRole('button', { name: 'Add one Bruschetta' }));
  expect(screen.getByText('$18.98')).toBeInTheDocument();
});

test('an unknown address shows the not found page', () => {
  renderAt('/nope');
  expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
});
