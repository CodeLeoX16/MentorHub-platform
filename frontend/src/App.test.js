// Purpose: Provides App test functionality for the MentorHub application.
// Flow: Imports dependencies, implements module behavior, and exports it for use by the application.

import { render, screen } from '@testing-library/react';
import App from './App';

test('renders learn react link', () => {
  render(<App />);
  const linkElement = screen.getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();
});
   