import { StudentProvider } from './context/StudentContext';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import './App.css';

export default function App() {
  return (
    <StudentProvider>
      <main className="app">
        <header className="app-header">
          <h1>Student Management App</h1>
          <p>Add students and scores - saved in your browser.</p>
        </header>
        <section className="card">
          <StudentForm />
        </section>
        <section className="card">
          <StudentList />
        </section>
      </main>
    </StudentProvider>
  );
}
