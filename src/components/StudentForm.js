import React, { useState, useContext } from 'react';
import { StudentContext } from '../context/Context';

const StudentForm = () => {
  const [name, setName] = useState('');
  const [score, setScore] = useState('');
  const { addStudent } = useContext(StudentContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const numericScore = Number(score);
    if (!trimmedName) {
      alert('Please enter a student name');
      return;
    }
    if (score !== '' && Number.isFinite(numericScore) && numericScore >= 0 && numericScore <= 100) {
      const newStudent = {
        name: trimmedName,
        score: numericScore,
        // Date.now() alone can repeat when adding quickly
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      };
      addStudent(newStudent);
      setName('');
      setScore('');
    } else {
      alert("Please enter a valid score between 0 and 100");
    }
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
};

export default StudentForm;
