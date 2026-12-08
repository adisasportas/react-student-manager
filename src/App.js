import React from 'react';
import { StudentProvider } from './context/StudentContext';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';

const App = () => {
  return (
    <StudentProvider>
      <div>
        <h1>Student Management App</h1>
        <StudentForm />
        <StudentList />
      </div>
    </StudentProvider>
  );
};

export default App;
