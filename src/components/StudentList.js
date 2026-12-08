import React, { useContext } from 'react';
import { StudentContext } from '../context/Context';

const StudentList = () => {
  const { students, removeStudent } = useContext(StudentContext);

  if (students.length === 0) {
    return <p>No students yet.</p>;
  }

  const average = students.reduce((sum, s) => sum + s.score, 0) / students.length;

  return (
    <div>
      <p>Average score: {average.toFixed(1)}</p>
      <ul>
        {students.map((student) => (
          <li key={student.id}>
            {student.name} - {student.score}
            <button onClick={() => removeStudent(student.id)} aria-label={`Remove ${student.name}`}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StudentList;