import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('sets the homepage canonical and updates metadata during navigation', () => {
  window.scrollTo = jest.fn();
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Manish Niure', level: 1 })).toBeInTheDocument();
  expect(document.title).toBe('Manish Niure | Student, Researcher & Software Engineer');
  const canonical = () => document.querySelector('link[rel="canonical"]').href;
  expect(canonical()).toBe('https://manishniure.com.np/');
  expect(JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent)['@type']).toBe('Person');

  fireEvent.click(screen.getByRole('link', { name: 'Projects' }));
  expect(canonical()).toBe('https://manishniure.com.np/projects');
  expect(document.title).toBe('Projects | Manish Niure');
  expect(document.querySelector('script[type="application/ld+json"]')).toBeNull();
});
