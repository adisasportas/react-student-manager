import { useStudents } from '../context/StudentContext';
import { averageScore } from '../utils/validation';

export default function StudentList() {
  const { students, removeStudent } = useStudents();

  if (students.length === 0) {
    return <p>No students yet.</p>;
  }

  return (
    <div>
      <p>Average score: {averageScore(students).toFixed(1)}</p>
      <ul>
        {students.map((student) => (
          <li key={student.id}>
            {student.name} - {student.score}
            <button onClick={() => removeStudent(student.id)} aria-label={`Remove ${student.name}`}>
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
