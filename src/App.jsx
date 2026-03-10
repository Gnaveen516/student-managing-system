import { useState, useMemo } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import { GraduationCap } from 'lucide-react';
import { useStudentStore } from './store/studentStore';
import { useActivityStore } from './store/activityStore';
import { StudentForm } from './components/StudentForm';
import { StudentTable } from './components/StudentTable';
import { DeleteConfirmationModal } from './components/DeleteConfirmationModal';
import { NotificationBell } from './components/NotificationBell';
import { ThemeToggle } from './components/ThemeToggle';
import { exportToExcel } from './utils/helpers';
import { TOAST_CONFIG } from './constants/config';
import './App.css';

function App() {
  const { students, loading, addStudent, updateStudent, deleteStudent } = useStudentStore();
  const { addActivity } = useActivityStore();
  const [editingStudent, setEditingStudent] = useState(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showForm, setShowForm] = useState(false);

  const filteredStudents = useMemo(() => {
    if (!searchQuery.trim()) return students;
    
    const query = searchQuery.toLowerCase();
    return students.filter(s => 
      s.name.toLowerCase().includes(query) ||
      s.email.toLowerCase().includes(query) ||
      s.age.toString().includes(query)
    );
  }, [students, searchQuery]);

  const handleSubmit = async (studentData) => {
    try {
      if (editingStudent) {
        await updateStudent(editingStudent.id, studentData);
        toast.success('Student updated successfully!', TOAST_CONFIG.success);
        addActivity(`Updated student: ${studentData.name}`);
        setEditingStudent(null);
      } else {
        await addStudent(studentData);
        toast.success('Student added successfully!', TOAST_CONFIG.success);
        addActivity(`Added new student: ${studentData.name}`);
      }
      setShowForm(false);
    } catch (error) {
      toast.error('Operation failed. Please try again.', TOAST_CONFIG.error);
    }
  };

  const handleEdit = (student) => {
    setEditingStudent(student);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteClick = (id) => {
    setStudentToDelete(id);
    setDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      const student = students.find(s => s.id === studentToDelete);
      await deleteStudent(studentToDelete);
      toast.success('Student deleted successfully!', TOAST_CONFIG.success);
      addActivity(`Deleted student: ${student?.name || 'Unknown'}`);
      setDeleteModalOpen(false);
      setStudentToDelete(null);
    } catch (error) {
      toast.error('Delete failed. Please try again.', TOAST_CONFIG.error);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteModalOpen(false);
    setStudentToDelete(null);
  };

  const handleExport = () => {
    const dataToExport = searchQuery ? filteredStudents : students;
    const result = exportToExcel(dataToExport);
    
    if (result.success) {
      toast.success('Excel file downloaded successfully!', TOAST_CONFIG.success);
    } else {
      toast.error('Export failed. Please try again.', TOAST_CONFIG.error);
    }
  };

  return (
    <div className="app">
      <Toaster position="top-right" />
      
      <header className="app-header">
        <div className="header-content">
          <div className="header-left">
            <GraduationCap size={28} />
            <div>
              <h1>Student Management System</h1>
              <p>Manage your students efficiently and effectively</p>
            </div>
          </div>
          <div className="header-actions">
            <ThemeToggle />
            <NotificationBell />
          </div>
        </div>
      </header>

      <main className="app-main">
        <div className="form-toggle-section">
          <button 
            className="btn-toggle-form" 
            onClick={() => setShowForm(true)}
          >
            + Add New Student
          </button>
        </div>

        <StudentTable
          students={filteredStudents}
          onEdit={handleEdit}
          onDelete={handleDeleteClick}
          onExport={handleExport}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          loading={loading}
        />
      </main>

      {showForm && (
        <div className="modal-overlay" onClick={() => {
          setEditingStudent(null);
          setShowForm(false);
        }}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <StudentForm
              editingStudent={editingStudent}
              onSubmit={handleSubmit}
              onCancel={() => {
                setEditingStudent(null);
                setShowForm(false);
              }}
              loading={loading}
            />
          </div>
        </div>
      )}

      <DeleteConfirmationModal
        isOpen={deleteModalOpen}
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
        loading={loading}
      />

      <footer className="app-footer">
        <p>Built with React, Zustand, Framer Motion & Modern Web Technologies</p>
      </footer>
    </div>
  );
}

export default App;