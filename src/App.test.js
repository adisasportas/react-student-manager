import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

beforeEach(() => localStorage.clear());

const addStudent = (name, score) => {
  fireEvent.change(screen.getByPlaceholderText('Student Name'), { target: { value: name } });
  fireEvent.change(screen.getByPlaceholderText('Score'), { target: { value: score } });
  fireEvent.click(screen.getByText('Add Student'));
};

test('adds and removes students, saving to localStorage', () => {
  render(<App />);
  expect(screen.getByText('No students yet.')).toBeInTheDocument();
  addStudent('Noa', '90');
  addStudent('Omer', '70');
  expect(screen.getByText('Noa - 90')).toBeInTheDocument();
  expect(screen.getByText('Average score: 80.0')).toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem('students'))).toHaveLength(2);

  fireEvent.click(screen.getByLabelText('Remove Noa'));
  expect(screen.queryByText('Noa - 90')).not.toBeInTheDocument();
});

test('rejects blank names', () => {
  window.alert = jest.fn();
  render(<App />);
  addStudent('   ', '50');
  expect(window.alert).toHaveBeenCalled();
  expect(screen.getByText('No students yet.')).toBeInTheDocument();
});

test('survives corrupted localStorage', () => {
  localStorage.setItem('students', '{not json');
  render(<App />);
  expect(screen.getByText('No students yet.')).toBeInTheDocument();
});
