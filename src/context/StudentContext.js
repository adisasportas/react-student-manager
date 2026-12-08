import { createContext, useContext, useEffect, useState } from 'react';

const STORAGE_KEY = 'students';
const StudentContext = createContext(null);

function loadStudents() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function StudentProvider({ children }) {
  const [students, setStudents] = useState(loadStudents);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }, [students]);

  const addStudent = (student) => setStudents((prev) => [...prev, student]);
  const removeStudent = (id) => setStudents((prev) => prev.filter((s) => s.id !== id));

  return (
    <StudentContext.Provider value={{ students, addStudent, removeStudent }}>
      {children}
    </StudentContext.Provider>
  );
}

/** Access the students list; must be used inside <StudentProvider>. */
export function useStudents() {
  const context = useContext(StudentContext);
  if (!context) {
    throw new Error('useStudents must be used inside <StudentProvider>');
  }
  return context;
}
