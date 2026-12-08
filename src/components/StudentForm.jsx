import { useState } from 'react';
import { useStudents } from '../context/StudentContext';
import { validateStudent } from '../utils/validation';

export default function StudentForm() {
  const [name, setName] = useState('');
  const [score, setScore] = useState('');
  const { addStudent } = useStudents();

  const handleSubmit = (e) => {
    e.preventDefault();
    const error = validateStudent(name, score);
    if (error) {
      alert(error);
      return;
    }

    addStudent({
      name: name.trim(),
      score: Number(score),
      // Date.now() alone can repeat when adding quickly
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    });
    setName('');
    setScore('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Score"
        value={score}
        onChange={(e) => setScore(e.target.value)}
        min="0"
        max="100"
        required
      />
      <button type="submit">Add Student</button>
    </form>
  );
}
