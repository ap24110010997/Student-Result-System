import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the login portal', () => {
  render(<App />);
  expect(screen.getByText(/student result portal/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
});
